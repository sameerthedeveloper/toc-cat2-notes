/* Finite automata: DFA, NFA and ε-NFA simulation, ε-closure and subset construction.
   A machine is { kind, states, sigma, start, final, d } where d[q][a] is an array of states
   (a DFA has exactly one), and the symbol 'ε' marks epsilon moves. */
export const EPS = 'ε';

export const FAS = {
  dfa01: {
    title: 'DFA: strings over {0,1} that end in 01', kind: 'DFA', states: ['q0', 'q1', 'q2'], sigma: ['0', '1'], start: 'q0', final: ['q2'],
    d: { q0: { 0: ['q1'], 1: ['q0'] }, q1: { 0: ['q1'], 1: ['q2'] }, q2: { 0: ['q1'], 1: ['q0'] } }, tests: ['1101', '0110', '01', '1001'],
  },
  div3: {
    title: 'DFA: binary numbers divisible by 3 (state = remainder)', kind: 'DFA', states: ['r0', 'r1', 'r2'], sigma: ['0', '1'], start: 'r0', final: ['r0'],
    d: { r0: { 0: ['r0'], 1: ['r1'] }, r1: { 0: ['r2'], 1: ['r0'] }, r2: { 0: ['r1'], 1: ['r2'] } }, tests: ['110', '1001', '111', '0'],
  },
  evens: {
    title: 'DFA: even number of 0s and even number of 1s', kind: 'DFA', states: ['EE', 'EO', 'OE', 'OO'], sigma: ['0', '1'], start: 'EE', final: ['EE'],
    d: { EE: { 0: ['OE'], 1: ['EO'] }, EO: { 0: ['OO'], 1: ['EE'] }, OE: { 0: ['EE'], 1: ['OO'] }, OO: { 0: ['EO'], 1: ['OE'] } }, tests: ['1001', '0101', '100', '11'],
  },
  nfa01: {
    title: 'NFA: strings over {0,1} that end in 01', kind: 'NFA', states: ['q0', 'q1', 'q2'], sigma: ['0', '1'], start: 'q0', final: ['q2'],
    d: { q0: { 0: ['q0', 'q1'], 1: ['q0'] }, q1: { 1: ['q2'] }, q2: {} }, tests: ['00101', '0110', '01'],
  },
  third: {
    title: 'NFA: third symbol from the end is 1', kind: 'NFA', states: ['p', 'q', 'r', 's'], sigma: ['0', '1'], start: 'p', final: ['s'],
    d: { p: { 0: ['p'], 1: ['p', 'q'] }, q: { 0: ['r'], 1: ['r'] }, r: { 0: ['s'], 1: ['s'] }, s: {} }, tests: ['0100', '1011', '011'],
  },
  enfa: {
    title: 'ε-NFA: a*b*c*', kind: 'ε-NFA', states: ['q0', 'q1', 'q2'], sigma: ['a', 'b', 'c'], start: 'q0', final: ['q2'],
    d: { q0: { a: ['q0'], ε: ['q1'] }, q1: { b: ['q1'], ε: ['q2'] }, q2: { c: ['q2'] } }, tests: ['aabcc', 'abc', 'acb', ''],
  },
};

const mv = (m, q, a) => (m.d[q] && m.d[q][a]) || [];
export const setName = (S) => (S.length ? '{' + [...S].sort((x, y) => m_ord(x, y)).join(',') + '}' : '∅');
const m_ord = (x, y) => String(x).localeCompare(String(y), 'en', { numeric: true });
const norm = (S) => [...new Set(S)].sort(m_ord);

export function eclose(m, S) {
  const out = new Set(S), stack = [...S];
  while (stack.length) {
    const q = stack.pop();
    for (const p of mv(m, q, EPS)) if (!out.has(p)) { out.add(p); stack.push(p); }
  }
  return norm(out);
}

/* Run a string: returns the sequence of state sets (singletons for a DFA). */
export function run(m, w) {
  const usesE = m.kind === 'ε-NFA';
  let cur = usesE ? eclose(m, [m.start]) : [m.start];
  const trace = [{ sym: null, set: cur }];
  for (const a of w) {
    if (!m.sigma.includes(a)) throw new Error(`symbol "${a}" is not in Σ = {${m.sigma.join(', ')}}`);
    let nxt = norm(cur.flatMap((q) => mv(m, q, a)));
    if (usesE) nxt = eclose(m, nxt);
    trace.push({ sym: a, set: nxt });
    cur = nxt;
  }
  return { trace, accept: cur.some((q) => m.final.includes(q)) };
}

/* Subset construction (lazy, reachable subsets only). Works for NFA and ε-NFA. */
export function subset(m) {
  const usesE = m.kind === 'ε-NFA';
  const start = usesE ? eclose(m, [m.start]) : [m.start];
  const key = (S) => S.join('\u0001');
  const seen = new Map([[key(start), start]]), order = [start], rows = [];
  for (let i = 0; i < order.length; i++) {
    const S = order[i], row = { S, to: {} };
    for (const a of m.sigma) {
      let T = norm(S.flatMap((q) => mv(m, q, a)));
      if (usesE) T = eclose(m, T);
      row.to[a] = T;
      if (!seen.has(key(T))) { seen.set(key(T), T); order.push(T); }
    }
    row.final = S.some((q) => m.final.includes(q));
    rows.push(row);
  }
  return { start, rows };
}

/* ε-NFA to NFA: δ'(q, a) = ECLOSE(δ(ECLOSE(q), a)); q is final if ECLOSE(q) meets F. */
export function removeEps(m) {
  return m.states.map((q) => {
    const E = eclose(m, [q]);
    const to = {};
    for (const a of m.sigma) to[a] = eclose(m, norm(E.flatMap((p) => mv(m, p, a))));
    return { q, E, to, final: E.some((p) => m.final.includes(p)) };
  });
}

/* Parse a machine typed as text, one transition per line: "q0 a q1" ("q0 ε q1" for ε moves). */
export function parseFA(text, kind, start, finals) {
  const d = {}, states = new Set(), sigma = new Set();
  text.split('\n').map((l) => l.trim()).filter(Boolean).forEach((l, i) => {
    const p = l.split(/[\s,]+/);
    if (p.length !== 3) throw new Error(`line ${i + 1}: write "from symbol to", for example "q0 a q1"`);
    const [f, a0, t] = p, a = /^(eps|e|ε|epsilon)$/i.test(a0) ? EPS : a0;
    if (a === EPS && kind !== 'ε-NFA') throw new Error(`line ${i + 1}: ε moves need kind ε-NFA`);
    states.add(f); states.add(t); if (a !== EPS) sigma.add(a);
    ((d[f] ||= {})[a] ||= []).includes(t) || d[f][a].push(t);
  });
  const st = start.trim(), F = finals.split(/[\s,]+/).filter(Boolean);
  if (!st) throw new Error('give a start state');
  states.add(st); F.forEach((q) => states.add(q));
  if (kind === 'DFA') {
    for (const q of states) for (const a of sigma) {
      const n = (d[q] && d[q][a]) || [];
      if (n.length !== 1) throw new Error(`a DFA needs exactly one move from ${q} on ${a} (found ${n.length})`);
    }
  }
  return { title: 'Your machine', kind, states: norm(states), sigma: [...sigma].sort(m_ord), start: st, final: F, d, tests: [] };
}

export function faText(m) {
  const lines = [];
  for (const q of m.states) for (const a of Object.keys(m.d[q] || {})) for (const t of m.d[q][a]) lines.push(`${q} ${a} ${t}`);
  return lines.join('\n');
}

/* Regular expression tester: textbook notation to a JavaScript RegExp.
   + is union, juxtaposition is concatenation, * is star, ε is the empty string. */
export function reToJs(re) {
  const s = re.replace(/\s+/g, '');
  if (!s) throw new Error('type a regular expression');
  if (/∅/.test(s)) throw new Error('∅ cannot be tested here; it matches nothing');
  if (/[^A-Za-z0-9()+*ε^]/.test(s)) throw new Error('use letters or digits, ( ) + * and ε only');
  let out = '';
  for (const c of s) out += c === '+' ? '|' : c === 'ε' ? '(?:)' : c === '(' ? '(?:' : c === '^' ? '' : c;
  return new RegExp('^(?:' + out + ')$');
}
