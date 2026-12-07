/* Semester-end additions: Module I, Module II, the regular-expression chapters of Module III and a revision appendix.
   Worked examples only on the high-weight topics; the others carry concept and exam answers. */
const Q = (m, q, a) => ({ m, q, a });

const HIER = `<svg class="net" viewBox="0 0 560 230" width="560" role="img" aria-label="Chomsky hierarchy">
<g class="nd"><rect x="10" y="10" width="540" height="210" rx="10"/><text x="24" y="32">Type 0 · recursively enumerable · Turing machine</text></g>
<g class="nd"><rect x="40" y="44" width="480" height="168" rx="10"/><text x="54" y="66">Type 1 · context-sensitive · linear bounded automaton</text></g>
<g class="nd hi"><rect x="70" y="78" width="420" height="126" rx="10"/><text x="84" y="100">Type 2 · context-free · pushdown automaton</text></g>
<g class="nd prop"><rect x="100" y="112" width="360" height="84" rx="10"/><text x="114" y="134">Type 3 · regular · finite automaton</text><text x="114" y="160">regular expressions, regular grammars</text></g>
</svg>`;

export const T1 = [
  {
    id: 'm1-1', mod: 'm1', title: 'Why study automata theory', pr: 'High',
    tags: 'introduction theory of computation automata meaning importance applications computational models chomsky hierarchy',
    body: `
<div class="def"><b>Theory of computation</b> studies what can be computed, how efficiently, and with which abstract machines. Its three branches are <b>automata theory</b> (machine models), <b>computability</b> (what is solvable at all) and <b>complexity</b> (how much time and space it costs).</div>
<p>An <b>automaton</b> (plural automata, Greek for "self-acting") is an abstract machine that reads an input one symbol at a time, changes state according to fixed rules, and finally <b>accepts or rejects</b> the input. It has no physical form; it is a mathematical model of computation.</p>
<h2>Why it matters</h2>
<ul><li>It gives precise models for designing and checking software and hardware that have a finite number of states.</li><li>It tells us the limits of computers: some problems (the halting problem) cannot be solved by any program.</li><li>It is the foundation of compilers, text search and formal verification.</li></ul>
<h2>Applications</h2>
<table><tr><th>Area</th><th>Automaton used</th></tr>
<tr><td>Lexical analyser of a compiler (tokens)</td><td>Finite automaton, regular expressions</td></tr>
<tr><td>Text search, grep, find-and-replace</td><td>Finite automaton</td></tr>
<tr><td>Digital circuit and protocol design and verification</td><td>Finite automaton (state machines)</td></tr>
<tr><td>Parser of a compiler, XML and HTML checking</td><td>Context-free grammar, pushdown automaton</td></tr>
<tr><td>Natural language processing</td><td>Grammars, automata</td></tr>
<tr><td>What any computer can or cannot do</td><td>Turing machine</td></tr></table>
<h2>Computational models: the Chomsky hierarchy</h2>
${HIER}
<table><tr><th>Type</th><th>Grammar</th><th>Language</th><th>Machine</th><th>Memory</th></tr>
<tr><td>3</td><td>Regular</td><td>Regular</td><td>Finite automaton</td><td>None beyond the state</td></tr>
<tr><td>2</td><td>Context-free</td><td>Context-free</td><td>Pushdown automaton</td><td>One stack</td></tr>
<tr><td>1</td><td>Context-sensitive</td><td>Context-sensitive</td><td>Linear bounded automaton</td><td>Tape bounded by input length</td></tr>
<tr><td>0</td><td>Unrestricted</td><td>Recursively enumerable</td><td>Turing machine</td><td>Unbounded tape</td></tr></table>
<p>Each class is a proper subset of the one above it.</p>`,
    qa: [
      Q(2, 'What is an automaton?', 'An abstract self-operating machine that reads input symbols one by one, moves between a finite set of states by fixed rules, and accepts or rejects the input.'),
      Q(2, 'List any four applications of automata theory.', 'Lexical analysis in compilers, text pattern search, digital circuit and protocol verification, parsing (CFG and PDA), natural language processing.'),
      Q(5, 'Explain the Chomsky hierarchy.', 'Four types of grammars with their languages and machines: Type 3 regular (FA), Type 2 context-free (PDA), Type 1 context-sensitive (LBA), Type 0 unrestricted (TM); each class properly contains the next. Draw the nested diagram.'),
    ],
  },
  {
    id: 'm1-2', mod: 'm1', title: 'Introduction to formal proof', pr: 'High',
    tags: 'formal proof statements propositions theorem lemma corollary logical connectives implication equivalence if and only if direct proof deductive',
    body: `
<div class="def"><b>Formal proof.</b> A sequence of statements in which each statement is a hypothesis, an axiom, a known theorem, or follows from earlier statements by a logical rule; the last statement is the conclusion. Such a proof is <b>deductive</b>.</div>
<h2>Vocabulary</h2>
<table><tr><th>Term</th><th>Meaning</th></tr>
<tr><td>Statement (proposition)</td><td>A sentence that is either true or false</td></tr>
<tr><td>Theorem</td><td>An important statement that has been proved</td></tr>
<tr><td>Lemma</td><td>A smaller result proved to help prove a theorem</td></tr>
<tr><td>Corollary</td><td>A result that follows easily from a theorem</td></tr>
<tr><td>Hypothesis, conclusion</td><td>In "if H then C", H is assumed, C is to be shown</td></tr></table>
<h2>Logical connectives</h2>
<table><tr><th>P</th><th>Q</th><th>¬P</th><th>P ∧ Q</th><th>P ∨ Q</th><th>P → Q</th><th>P ↔ Q</th></tr>
<tr><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>T</td><td>T</td></tr><tr><td>T</td><td>F</td><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td></tr>
<tr><td>F</td><td>T</td><td>T</td><td>F</td><td>T</td><td>T</td><td>F</td></tr><tr><td>F</td><td>F</td><td>T</td><td>F</td><td>F</td><td>T</td><td>T</td></tr></table>
<h2>Implication and equivalence</h2>
<ul><li><b>If H then C</b> (H → C) is false only when H is true and C is false.</li><li>From H → C: the <b>converse</b> is C → H, the <b>inverse</b> ¬H → ¬C, and the <b>contrapositive</b> ¬C → ¬H. Only the contrapositive is equivalent to the original.</li><li><b>A if and only if B</b> (A ↔ B) needs two proofs: <b>if</b> part (B → A) and <b>only-if</b> part (A → B).</li></ul>
<h2>Direct proof</h2>
<p>Assume the hypothesis and reach the conclusion by valid steps. Example: <i>if m and n are even, m + n is even.</i> m = 2a, n = 2b, so m + n = 2(a + b), which is even.</p>`,
    qa: [
      Q(2, 'Distinguish theorem, lemma and corollary.', 'A theorem is a major proved statement; a lemma is a helper result used to prove it; a corollary follows directly from a theorem.'),
      Q(2, 'What is the contrapositive of "if H then C"? Is it equivalent?', '"If not C then not H". Yes, it is logically equivalent to the original statement.'),
      Q(5, 'Explain deductive proof and the parts of an if-and-only-if proof.', 'Definition of deductive proof as a chain from hypotheses to conclusion; implication, converse, contrapositive; A iff B proved by both directions; one short direct-proof example.'),
    ],
  },
  {
    id: 'm1-3', mod: 'm1', title: 'Additional forms of proof', pr: 'High',
    tags: 'proof by contrapositive contradiction cases counterexample existence uniqueness set equality',
    body: `
<table><tr><th>Method</th><th>Idea</th><th>Classic example</th></tr>
<tr><td><b>Contrapositive</b></td><td>To prove H → C, prove ¬C → ¬H</td><td>If n² is even then n is even: if n is odd, n = 2k+1, n² = 2(2k²+2k)+1 is odd</td></tr>
<tr><td><b>Contradiction</b></td><td>Assume H and ¬C, derive something false</td><td>√2 is irrational; there are infinitely many primes</td></tr>
<tr><td><b>Cases</b></td><td>Split into exhaustive cases and prove each</td><td>n(n+1) is even: case n even, case n odd</td></tr>
<tr><td><b>Counterexample</b></td><td>Disprove "for all x, P(x)" by one x with P(x) false</td><td>"All primes are odd" fails at 2</td></tr>
<tr><td><b>Existence</b></td><td>Show an object exists, constructively (build it) or non-constructively</td><td>There is a DFA for every regular expression (build it)</td></tr>
<tr><td><b>Uniqueness</b></td><td>Assume two objects satisfy the property and show they are equal</td><td>The identity element of a group is unique</td></tr></table>
<p><b>Proofs about sets.</b> To show two sets are equal, prove each is a subset of the other (two inclusions), e.g. R ∪ (S ∩ T) = (R ∪ S) ∩ (R ∪ T).</p>
<p><b>Proof by contradiction, √2.</b> Suppose √2 = a/b in lowest terms. Then a² = 2b², so a is even, a = 2k, giving b² = 2k², so b is even too. Both even contradicts lowest terms.</p>`,
    qa: [
      Q(2, 'What is a counterexample?', 'A single instance that makes a universal statement false, which is enough to disprove it.'),
      Q(5, 'Prove that √2 is irrational.', 'Proof by contradiction: assume √2 = a/b in lowest terms; a² = 2b² forces a even, then b even, contradicting lowest terms.'),
      Q(5, 'Explain proof by contrapositive and proof by contradiction with one example each.', 'Contrapositive: n² even ⇒ n even, shown via n odd ⇒ n² odd. Contradiction: √2 irrational or infinitely many primes.'),
    ],
  },
  {
    id: 'm1-4', mod: 'm1', title: 'Inductive proofs', pr: 'Very High',
    tags: 'mathematical induction base case induction hypothesis induction step strong induction structural induction solved problems',
    body: `
<div class="def"><b>Principle of mathematical induction.</b> To prove S(n) for all n ≥ n₀: (1) <b>basis</b> — prove S(n₀); (2) <b>induction step</b> — assume S(n) for an arbitrary n ≥ n₀ (the <b>induction hypothesis</b>) and prove S(n + 1). Then S(n) holds for every n ≥ n₀.</div>
<ul><li><b>Strong (complete) induction:</b> in the step assume S(n₀), S(n₀+1), …, S(n) all hold and prove S(n+1). Useful when n+1 depends on a value further back.</li><li><b>Structural induction:</b> for recursively defined objects (strings, trees, expressions): prove the property for the basis objects, then show each construction rule preserves it.</li><li><b>Mutual induction:</b> prove several statements together, as in proving what each state of an automaton means.</li></ul>
<div class="tip"><b>Exam layout.</b> Write the statement S(n), then the basis with the actual numbers, then "assume S(k)", then the algebra that turns S(k) into S(k+1), and end with "hence by induction S(n) holds for all n ≥ n₀".</div>
<h2>Solved problems</h2>
<div class="ex"><b>1. Prove 1 + 2 + … + n = n(n+1)/2 for n ≥ 1.</b>
<pre>Basis n = 1: left side 1, right side 1·2/2 = 1. True.
Hypothesis: 1 + 2 + … + k = k(k+1)/2.
Step: 1 + … + k + (k+1) = k(k+1)/2 + (k+1) = (k+1)(k+2)/2,
      which is the formula with n = k+1. Hence true for all n ≥ 1.</pre></div>
<div class="ex"><b>2. Prove 1 + 3 + 5 + … + (2n − 1) = n².</b>
<pre>Basis n = 1: 1 = 1². True.
Hypothesis: 1 + 3 + … + (2k − 1) = k².
Step: k² + (2(k+1) − 1) = k² + 2k + 1 = (k+1)². Hence true for all n ≥ 1.</pre></div>
<div class="ex"><b>3. Prove that if x ≥ 4 then 2ˣ ≥ x² (Hopcroft).</b>
<pre>Basis x = 4: 2⁴ = 16 = 4². True.
Hypothesis: 2ˣ ≥ x² for some x ≥ 4.
Step: 2ˣ⁺¹ = 2·2ˣ ≥ 2x².  Need 2x² ≥ (x+1)² = x² + 2x + 1, i.e. x² ≥ 2x + 1.
      For x ≥ 4: x² ≥ 4x = 2x + 2x ≥ 2x + 8 > 2x + 1. So 2ˣ⁺¹ ≥ (x+1)².</pre></div>
<div class="ex"><b>4. Strong induction: every integer n ≥ 2 is a sum of 2s and 3s.</b>
<pre>Basis n = 2 (= 2) and n = 3 (= 3).
Step n ≥ 4: n − 2 ≥ 2, so by the hypothesis n − 2 is a sum of 2s and 3s.
      Add one more 2 to get n. Hence true for all n ≥ 2.</pre></div>
<div class="ex"><b>5. Structural induction on strings: |xy| = |x| + |y|.</b>
<pre>Induct on y. Basis y = ε: |xε| = |x| = |x| + 0.
Step y = za (a a symbol): |x(za)| = |(xz)a| = |xz| + 1 = |x| + |z| + 1 = |x| + |za|.</pre></div>`,
    qa: [
      Q(2, 'State the principle of mathematical induction.', 'If S(n₀) is true and S(n) ⇒ S(n+1) for every n ≥ n₀, then S(n) is true for all n ≥ n₀.'),
      Q(2, 'What is structural induction?', 'Induction over recursively defined objects: prove the property for the basis objects and show each rule that builds bigger objects preserves it.'),
      Q(5, 'Prove by induction that 1 + 2 + … + n = n(n+1)/2.', 'Basis n = 1; hypothesis for k; step adds k + 1 to get (k+1)(k+2)/2.'),
      Q(13, 'Explain mathematical induction, strong induction and structural induction, and prove that if x ≥ 4 then 2ˣ ≥ x².', '<p>Principle with basis, hypothesis and step (3). Strong induction with the sums of 2s and 3s example (3). Structural induction with |xy| = |x| + |y| (3). The 2ˣ ≥ x² proof with every inequality written (4).</p>'),
    ],
  },
  {
    id: 'm1-5', mod: 'm1', title: 'Central concepts of automata theory', pr: 'High',
    tags: 'symbols alphabets strings empty string length concatenation powers sigma star kleene closure positive closure languages operations grammar',
    body: `
<table><tr><th>Concept</th><th>Meaning</th><th>Example</th></tr>
<tr><td><b>Symbol</b></td><td>An indivisible character</td><td>a, 0, 1</td></tr>
<tr><td><b>Alphabet Σ</b></td><td>A finite, non-empty set of symbols</td><td>Σ = {0, 1}</td></tr>
<tr><td><b>String (word)</b></td><td>A finite sequence of symbols from Σ</td><td>0110</td></tr>
<tr><td><b>Empty string ε</b></td><td>The string with no symbols, |ε| = 0</td><td>ε</td></tr>
<tr><td><b>Length |w|</b></td><td>Number of symbol positions</td><td>|0110| = 4</td></tr>
<tr><td><b>Powers Σᵏ</b></td><td>All strings of length k; |Σᵏ| = |Σ|ᵏ</td><td>Σ² = {00, 01, 10, 11}</td></tr>
<tr><td><b>Kleene closure Σ*</b></td><td>Σ⁰ ∪ Σ¹ ∪ Σ² ∪ …, includes ε</td><td>{ε, 0, 1, 00, …}</td></tr>
<tr><td><b>Positive closure Σ⁺</b></td><td>Σ¹ ∪ Σ² ∪ … = Σ* − {ε}</td><td>{0, 1, 00, …}</td></tr>
<tr><td><b>Concatenation xy</b></td><td>x followed by y; εw = wε = w</td><td>x = 01, y = 1 → xy = 011</td></tr>
<tr><td><b>Language L</b></td><td>Any subset of Σ*</td><td>{0ⁿ1ⁿ : n ≥ 0}</td></tr></table>
<p>A string of length n has n + 1 prefixes and n + 1 suffixes. The reversal wᴿ writes w backwards.</p>
<h2>Operations on languages</h2>
<ul><li>Union L ∪ M, intersection L ∩ M, difference L − M, complement Σ* − L.</li><li><b>Concatenation</b> LM = {xy : x ∈ L, y ∈ M}. Example: {a, ab}{b, bb} = {ab, abb, abbb} (abb appears twice but is listed once).</li><li><b>Kleene star</b> L* = L⁰ ∪ L¹ ∪ L² ∪ …, with L⁰ = {ε}; <b>positive closure</b> L⁺ = LL*. Note ∅* = {ε}.</li></ul>
<h2>Grammars and automata</h2>
<p>A language can be <b>generated</b> by a grammar G = (V, T, P, S) — variables, terminals, productions, start symbol — or <b>recognised</b> by an automaton. The problem "is w in L?" is the membership problem that automata answer.</p>`,
    qa: [
      Q(2, 'Define alphabet, string and language.', 'An alphabet is a finite non-empty set of symbols; a string is a finite sequence of symbols from it; a language is a set of strings over the alphabet.'),
      Q(2, 'Distinguish Σ* and Σ⁺.', 'Σ* contains all strings over Σ including ε; Σ⁺ = Σ* − {ε} contains all non-empty strings.'),
      Q(5, 'Explain the operations on languages with examples.', 'Union, intersection, complement, concatenation with the {a, ab}{b, bb} example, Kleene star and positive closure with L⁰ = {ε}.'),
    ],
  },
];

export const T2 = [
  {
    id: 'm2-1', mod: 'm2', title: 'An informal picture of finite automata', pr: 'High',
    tags: 'finite automata informal states transitions input acceptance rejection transition diagram',
    body: `
<div class="def"><b>Finite automaton.</b> A machine with a finite set of states and no other memory. It starts in a start state, reads the input one symbol at a time, moves to the state given by its transition rules, and <b>accepts</b> if it is in a final (accepting) state when the input ends; otherwise it <b>rejects</b>.</div>
<h2>Transition diagram notation</h2>
<table><tr><th>Drawing</th><th>Meaning</th></tr>
<tr><td>Circle</td><td>A state</td></tr><tr><td>Arrow from nowhere</td><td>The start state</td></tr>
<tr><td>Double circle</td><td>A final (accepting) state</td></tr><tr><td>Labelled arrow p → q on a</td><td>In state p, reading a, go to q</td></tr></table>
<p><b>Everyday examples.</b> An on/off switch (two states, input "push"), a turnstile (locked/unlocked), a vending machine that tracks the amount inserted, a lexical analyser that recognises the keyword <code>then</code> one letter at a time.</p>
<p>The state is the machine's only memory: it records just enough about the input read so far to decide the future.</p>`,
    qa: [
      Q(2, 'When does a finite automaton accept a string?', 'When, after reading the whole string from the start state, it ends in a final (accepting) state.'),
      Q(5, 'Explain the working of a finite automaton with a transition diagram.', 'States, start arrow, final double circle, transitions; reading input symbol by symbol; accept or reject at the end; example such as an on/off switch.'),
    ],
  },
  {
    id: 'm2-2', mod: 'm2', title: 'Deterministic finite automata', pr: 'Very High',
    tags: 'dfa deterministic finite automaton five tuple transition function table diagram extended transition function language construction',
    body: `
<div class="def"><b>DFA.</b> A = (Q, Σ, δ, q₀, F): finite set of states Q, input alphabet Σ, transition function <b>δ : Q × Σ → Q</b>, start state q₀ ∈ Q, final states F ⊆ Q. Exactly one move for every state and symbol.</div>
<h2>Extended transition function</h2>
<p>δ̂ : Q × Σ* → Q processes a whole string: <b>δ̂(q, ε) = q</b> and <b>δ̂(q, wa) = δ(δ̂(q, w), a)</b>.</p>
<p><b>Language of the DFA:</b> L(A) = { w : δ̂(q₀, w) ∈ F }. A language accepted by some DFA is a <b>regular language</b>.</p>
<h2>Worked example: strings over {0,1} ending in 01</h2>
<table><tr><th>State</th><th>0</th><th>1</th><th>Meaning</th></tr>
<tr><td>→ q₀</td><td>q₁</td><td>q₀</td><td>has not just seen 0 or 01</td></tr>
<tr><td>q₁</td><td>q₁</td><td>q₂</td><td>last symbol was 0</td></tr>
<tr><td>* q₂</td><td>q₁</td><td>q₀</td><td>last two symbols were 01</td></tr></table>
<pre>δ̂(q₀, 1101):  q₀ -1→ q₀ -1→ q₀ -0→ q₁ -1→ q₂ ∈ F   accepted
δ̂(q₀, 0110):  q₀ -0→ q₁ -1→ q₂ -1→ q₀ -0→ q₁ ∉ F   rejected</pre>
<h2>Design method</h2>
<ol><li>Decide what each state must remember (last symbols seen, count mod k, remainder).</li><li>Write the start state and fill in one move per symbol, adding states as needed.</li><li>Add a dead (trap) state for impossible prefixes so the function is total.</li><li>Mark final states, then test two accepted and two rejected strings.</li></ol>
<p>Other standard problems: binary numbers divisible by 3 (state = remainder, δ(r, b) = (2r + b) mod 3), even number of 0s and 1s (four states EE, EO, OE, OO), strings starting with a given prefix (needs a dead state). Load them in the lab above.</p>`,
    qa: [
      Q(2, 'Define a DFA.', 'A 5-tuple (Q, Σ, δ, q₀, F) with δ : Q × Σ → Q giving exactly one next state for every state and input symbol.'),
      Q(2, 'Define the extended transition function of a DFA.', 'δ̂(q, ε) = q and δ̂(q, wa) = δ(δ̂(q, w), a); it gives the state reached after reading a whole string.'),
      Q(5, 'Construct a DFA for strings over {0, 1} that end in 01 and trace 1101.', 'Three states q₀, q₁, q₂ with the table above; trace q₀ q₀ q₀ q₁ q₂, accepted.'),
      Q(13, 'Define a DFA with its five tuples, explain the extended transition function and the language of a DFA, and construct DFAs for (i) binary numbers divisible by 3 and (ii) strings with an even number of 0s and 1s.', '<p>Definition and five tuples (3). δ̂ and L(A) (2). (i) states r₀, r₁, r₂, δ(r, b) = (2r + b) mod 3, final r₀, trace 110 (4). (ii) EE, EO, OE, OO with each symbol flipping one parity, final EE, trace 1001 (4).</p>'),
    ],
  },
  {
    id: 'm2-3', mod: 'm2', title: 'Nondeterministic finite automata', pr: 'Very High',
    tags: 'nfa nondeterministic finite automaton transition function power set acceptance construction dfa vs nfa',
    body: `
<div class="def"><b>NFA.</b> A = (Q, Σ, δ, q₀, F) where <b>δ : Q × Σ → 2^Q</b> (a set of next states, possibly empty). An NFA accepts w if <b>at least one</b> path from q₀ on w ends in a final state.</div>
<p>Extended function: δ̂(q, ε) = {q}; δ̂(q, wa) = ⋃ δ(p, a) over all p ∈ δ̂(q, w). L(A) = { w : δ̂(q₀, w) ∩ F ≠ ∅ }.</p>
<h2>Worked example: ending in 01</h2>
<p>q₀ loops on 0 and 1 and also guesses that the final 01 starts: q₀ —0→ q₁ —1→ q₂ (final).</p>
<pre>δ̂(q₀, 00101):  {q₀} -0→ {q₀,q₁} -0→ {q₀,q₁} -1→ {q₀,q₂} -0→ {q₀,q₁} -1→ {q₀,q₂}
contains q₂, so 00101 is accepted</pre>
<h2>DFA versus NFA</h2>
<table><tr><th></th><th>DFA</th><th>NFA</th></tr>
<tr><td>Moves per state and symbol</td><td>Exactly one</td><td>Zero, one or many</td></tr>
<tr><td>δ</td><td>Q × Σ → Q</td><td>Q × Σ → 2^Q</td></tr>
<tr><td>Acceptance</td><td>The single path ends in F</td><td>Some path ends in F</td></tr>
<tr><td>Size</td><td>Can need up to 2ⁿ states</td><td>Often much smaller</td></tr>
<tr><td>Power</td><td colspan="2" style="text-align:center">Equal: both accept exactly the regular languages</td></tr></table>`,
    qa: [
      Q(2, 'Define an NFA.', 'A 5-tuple (Q, Σ, δ, q₀, F) with δ : Q × Σ → 2^Q; it accepts if some computation path ends in a final state.'),
      Q(2, 'Differentiate DFA and NFA.', 'A DFA has exactly one move per state and symbol; an NFA may have zero or several, and accepts if any path accepts. Both recognise the same languages.'),
      Q(5, 'Construct an NFA for strings ending in 01 and process 00101.', 'Three-state NFA with the guess; the set trace shown above ends with {q₀, q₂}, which contains the final state.'),
    ],
  },
  {
    id: 'm2-4', mod: 'm2', title: 'Finite automata with ε-transitions', pr: 'Very High',
    tags: 'epsilon nfa transitions eclose epsilon closure processing conversion to nfa dfa',
    body: `
<div class="def"><b>ε-NFA.</b> An NFA that may also move <b>without reading input</b>: δ : Q × (Σ ∪ {ε}) → 2^Q.</div>
<p><b>ε-closure.</b> ECLOSE(q) is q together with every state reachable from q by ε-moves alone (defined recursively: q ∈ ECLOSE(q); if p ∈ ECLOSE(q) and r ∈ δ(p, ε), then r ∈ ECLOSE(q)).</p>
<p><b>Processing:</b> δ̂(q, ε) = ECLOSE(q); for wa, apply δ on a to every state in δ̂(q, w), then take the ε-closure of the result.</p>
<h2>Worked example: a*b*c*</h2>
<p>q₀ loops on a, q₁ loops on b, q₂ loops on c; ε-moves q₀ → q₁ → q₂; final q₂.</p>
<pre>ECLOSE(q₀) = {q₀, q₁, q₂}   ECLOSE(q₁) = {q₁, q₂}   ECLOSE(q₂) = {q₂}

Removing ε:  δ′(q, a) = ECLOSE(δ(ECLOSE(q), a))
  q₀: a → {q₀,q₁,q₂}   b → {q₁,q₂}   c → {q₂}
  q₁: a → ∅            b → {q₁,q₂}   c → {q₂}
  q₂: a → ∅            b → ∅         c → {q₂}
Final states: every q whose ECLOSE contains q₂, so q₀, q₁ and q₂.</pre>
<p><b>To a DFA directly:</b> the start state is ECLOSE(q₀), and each move is ECLOSE of the union of the moves; for a*b*c*:</p>
<table><tr><th>DFA state</th><th>a</th><th>b</th><th>c</th></tr><tr><td>→* {q₀,q₁,q₂}</td><td>{q₀,q₁,q₂}</td><td>{q₁,q₂}</td><td>{q₂}</td></tr><tr><td>* {q₁,q₂}</td><td>∅</td><td>{q₁,q₂}</td><td>{q₂}</td></tr><tr><td>* {q₂}</td><td>∅</td><td>∅</td><td>{q₂}</td></tr><tr><td>∅</td><td>∅</td><td>∅</td><td>∅</td></tr></table>`,
    qa: [
      Q(2, 'Define ε-closure.', 'ECLOSE(q) is the set of states reachable from q using only ε-transitions, including q itself.'),
      Q(5, 'Explain how an ε-NFA is converted to an NFA.', 'Compute ECLOSE of each state; δ′(q, a) = ECLOSE(δ(ECLOSE(q), a)); a state is final if its closure contains a final state; work the a*b*c* example.'),
      Q(13, 'Define an ε-NFA, compute ε-closures, and convert the ε-NFA for a*b*c* to an NFA and to a DFA.', '<p>Definition (2). ECLOSE of each state (3). NFA table with δ′ (4). DFA by subset construction: {q₀,q₁,q₂}, {q₁,q₂}, {q₂}, ∅ with moves and finals (4).</p>'),
    ],
  },
  {
    id: 'm2-5', mod: 'm2', title: 'Equivalence of automata', pr: 'Very High',
    tags: 'equivalence dfa nfa subset construction conversion theorem equivalent finite automata minimisation table filling',
    body: `
<div class="def"><b>Theorem.</b> For every NFA N there is a DFA D with L(D) = L(N). The construction is the <b>subset construction</b>: each DFA state is a set of NFA states.</div>
<h2>Subset construction</h2>
<ol><li>Start state of D: {q₀} (for an ε-NFA, ECLOSE(q₀)).</li><li>For a set S and symbol a: δ_D(S, a) = ⋃ δ_N(p, a) over p ∈ S (for an ε-NFA, take ECLOSE of the result).</li><li>Add new sets as they appear; build only reachable sets (lazy evaluation).</li><li>Final states of D: every set containing at least one NFA final state.</li></ol>
<p><b>Proof idea.</b> By induction on |w|, δ̂_D({q₀}, w) = δ̂_N(q₀, w), so both accept the same strings.</p>
<h2>Worked example: NFA for "ends in 01"</h2>
<table><tr><th>DFA state</th><th>0</th><th>1</th></tr>
<tr><td>→ {q₀}</td><td>{q₀,q₁}</td><td>{q₀}</td></tr>
<tr><td>{q₀,q₁}</td><td>{q₀,q₁}</td><td>{q₀,q₂}</td></tr>
<tr><td>* {q₀,q₂}</td><td>{q₀,q₁}</td><td>{q₀}</td></tr></table>
<p>Three reachable states out of 2³ = 8. Renaming them A, B, C gives exactly the DFA of the DFA topic.</p>
<p>The "third symbol from the end is 1" NFA has 4 states but its DFA needs 8: the 2ⁿ blow-up is real.</p>
<h2>Equivalence of two finite automata</h2>
<p>Two automata are equivalent if they accept the same language. Test: build the pair table starting from (start₁, start₂); for each symbol follow both machines. If some reachable pair has one final and one non-final state, they are <b>not</b> equivalent; otherwise they are. The same idea, the <b>table-filling algorithm</b>, finds equivalent states and minimises a DFA: mark pairs (final, non-final), then repeatedly mark (p, q) if some symbol leads to a marked pair; unmarked pairs can be merged.</p>`,
    qa: [
      Q(2, 'What is the subset construction?', 'The method that converts an NFA into an equivalent DFA whose states are sets of NFA states, built from {q₀} by taking unions of moves.'),
      Q(2, 'What is the maximum number of states in the DFA built from an n-state NFA?', '2ⁿ (all subsets); usually far fewer are reachable.'),
      Q(5, 'Convert the NFA for strings ending in 01 into a DFA.', 'Table above with {q₀}, {q₀,q₁}, {q₀,q₂}; final {q₀,q₂}.'),
      Q(13, 'Prove that for every NFA there is an equivalent DFA, and convert a given NFA to a DFA.', '<p>Statement (1). Subset construction steps (4). Inductive proof δ̂_D({q₀}, w) = δ̂_N(q₀, w) with basis and step (4). Worked conversion with table and diagram (4).</p>'),
    ],
  },
];

export const T3RE = [
  {
    id: 'm3-0', mod: 'm3', title: 'Regular expressions', pr: 'Very High',
    tags: 'regular expression definition union concatenation kleene star precedence construction identities arden',
    body: `
<div class="def"><b>Regular expression</b> (over Σ), defined inductively. <b>Basis:</b> ε, ∅ and each a ∈ Σ are regular expressions, with L(ε) = {ε}, L(∅) = ∅, L(a) = {a}. <b>Induction:</b> if E and F are regular expressions, so are <b>E + F</b> (union), <b>EF</b> (concatenation), <b>E*</b> (Kleene star) and <b>(E)</b>.</div>
<p><b>Precedence:</b> star first, then concatenation, then union. So 01* + 1 means (0(1*)) + 1.</p>
<h2>Standard constructions</h2>
<table><tr><th>Language over {0,1}</th><th>Regular expression</th></tr>
<tr><td>Ends in 01</td><td>(0+1)*01</td></tr><tr><td>Exactly one 1</td><td>0*10*</td></tr>
<tr><td>Contains 00</td><td>(0+1)*00(0+1)*</td></tr><tr><td>Even length</td><td>((0+1)(0+1))*</td></tr>
<tr><td>No two consecutive 1s</td><td>(0+10)*(ε+1)</td></tr><tr><td>Starts and ends with the same symbol</td><td>0(0+1)*0 + 1(0+1)*1 + 0 + 1</td></tr></table>
<h2>Identities</h2>
<p>∅ + R = R · ∅R = R∅ = ∅ · εR = Rε = R · ε* = ε · ∅* = ε · R + R = R · R*R* = R* · (R*)* = R* · RR* = R*R = R⁺ · (P + Q)* = (P*Q*)*.</p>
<p><b>Arden's theorem.</b> If P and Q are regular expressions and ε ∉ L(P), the equation R = Q + RP has the unique solution <b>R = QP*</b>. It is used to turn a finite automaton into a regular expression by solving its state equations.</p>`,
    qa: [
      Q(2, 'Define a regular expression.', 'Built from ε, ∅ and single symbols using union (+), concatenation and Kleene star (*), with parentheses; it denotes a regular language.'),
      Q(2, 'Write a regular expression for strings over {0,1} with no two consecutive 1s.', '(0 + 10)*(ε + 1).'),
      Q(5, 'State and explain Arden’s theorem.', 'R = Q + RP with ε ∉ P has the unique solution R = QP*; show it satisfies the equation and use it on one state equation.'),
    ],
  },
  {
    id: 'm3-0b', mod: 'm3', title: 'Finite automata and regular expressions', pr: 'Very High',
    tags: 'equivalence fa re conversion thompson construction re to nfa epsilon nfa fa to re state elimination kleene theorem',
    body: `
<div class="def"><b>Kleene's theorem.</b> A language is regular if and only if some regular expression denotes it. RE → ε-NFA (Thompson's construction) and FA → RE (state elimination or Arden's theorem) prove both directions.</div>
<h2>RE → ε-NFA: Thompson's construction</h2>
<p>Each piece gives an ε-NFA with one start and one final state, then pieces are joined.</p>
<table><tr><th>Expression</th><th>Construction</th></tr>
<tr><td>ε</td><td>start —ε→ final</td></tr><tr><td>a</td><td>start —a→ final</td></tr>
<tr><td>E + F</td><td>New start with ε to the starts of E and F; ε from both finals to a new final</td></tr>
<tr><td>EF</td><td>ε from the final of E to the start of F</td></tr>
<tr><td>E*</td><td>New start and final; ε from start to E's start and to the new final; ε from E's final back to E's start and to the new final</td></tr></table>
<div class="ex"><b>Example: (0+1)*1.</b> Build 0 and 1, join with the union rule, wrap in the star rule, then concatenate the machine for 1. The result has 10 states (2 per symbol machine, 2 for union, 2 for star, 2 for the last 1) and accepts every string ending in 1.</div>
<h2>FA → RE: state elimination</h2>
<p>Remove states one at a time. When state s is removed, for every predecessor q and successor p replace the edges by <b>R(q,p) + R(q,s) R(s,s)* R(s,p)</b>. When only the start and final states remain, read off the expression. The full method and a worked example are on the <a href="#m3-3">state elimination</a> page.</p>
<p><b>Path formula (Kleene).</b> R⁽ᵏ⁾ᵢⱼ = R⁽ᵏ⁻¹⁾ᵢⱼ + R⁽ᵏ⁻¹⁾ᵢₖ (R⁽ᵏ⁻¹⁾ₖₖ)* R⁽ᵏ⁻¹⁾ₖⱼ builds expressions for paths whose intermediate states are numbered at most k.</p>`,
    qa: [
      Q(2, 'State Kleene’s theorem.', 'The languages accepted by finite automata are exactly the languages denoted by regular expressions.'),
      Q(5, 'Explain Thompson’s construction for converting a regular expression to an ε-NFA.', 'Machines for ε and a; the union, concatenation and star rules with ε-moves; apply to (0+1)*1.'),
      Q(13, 'Prove that every regular expression has an equivalent ε-NFA, and convert (0+1)*1 to an ε-NFA and then to a DFA.', '<p>Induction on the structure of the expression with the five cases (5). Construction for (0+1)*1 (4). Subset construction to a DFA with the ε-closures (4).</p>'),
    ],
  },
];

export const TAPX = [
  {
    id: 'apx', mod: 'apx', title: 'Revision: definitions, theorems, comparisons', pr: 'Very High',
    tags: 'revision appendix definitions formulas comparison theorems two mark questions checklist',
    body: `
<h2>Machines at a glance</h2>
<table><tr><th>Machine</th><th>Tuple</th><th>Transition</th><th>Accepts</th></tr>
<tr><td>DFA</td><td>(Q, Σ, δ, q₀, F)</td><td>Q × Σ → Q</td><td>Regular</td></tr>
<tr><td>NFA</td><td>(Q, Σ, δ, q₀, F)</td><td>Q × Σ → 2^Q</td><td>Regular</td></tr>
<tr><td>ε-NFA</td><td>(Q, Σ, δ, q₀, F)</td><td>Q × (Σ ∪ {ε}) → 2^Q</td><td>Regular</td></tr>
<tr><td>PDA</td><td>(Q, Σ, Γ, δ, q₀, Z₀, F)</td><td>Q × (Σ ∪ {ε}) × Γ → finite subsets of Q × Γ*</td><td>Context-free</td></tr>
<tr><td>TM</td><td>(Q, Σ, Γ, δ, q₀, B, F)</td><td>Q × Γ → Q × Γ × {L, R}</td><td>Recursively enumerable</td></tr></table>
<h2>Grammars</h2>
<table><tr><th></th><th>Regular grammar</th><th>Context-free grammar</th></tr>
<tr><td>Productions</td><td>A → aB or A → a (one side linear)</td><td>A → α, any string of variables and terminals</td></tr>
<tr><td>Machine</td><td>Finite automaton</td><td>Pushdown automaton</td></tr><tr><td>Example</td><td>S → 0S | 1S | 01</td><td>S → 0S1 | ε</td></tr></table>
<h2>PDA versus Turing machine</h2>
<table><tr><th></th><th>PDA</th><th>Turing machine</th></tr>
<tr><td>Memory</td><td>Stack (last in, first out)</td><td>Infinite tape, read and write anywhere</td></tr>
<tr><td>Head movement</td><td>Input read left to right only</td><td>Left and right</td></tr>
<tr><td>Languages</td><td>Context-free</td><td>Recursively enumerable</td></tr>
<tr><td>Example it cannot / can do</td><td>Cannot accept aⁿbⁿcⁿ</td><td>Accepts aⁿbⁿcⁿ</td></tr></table>
<h2>Important theorems</h2>
<ol><li>Every NFA (and ε-NFA) has an equivalent DFA (subset construction).</li><li>Kleene: FA and regular expressions describe the same languages.</li><li>Arden: R = Q + RP, ε ∉ P ⇒ R = QP*.</li><li>Pumping lemma for regular languages: w = xyz, |xy| ≤ p, |y| ≥ 1, xyⁱz ∈ L.</li><li>Regular languages are closed under union, intersection, complement, difference, concatenation, star, reversal.</li><li>Every CFL without ε has a grammar in CNF and in GNF.</li><li>Pumping lemma for CFLs: w = uvxyz, |vxy| ≤ p, |vy| ≥ 1, uvⁱxyⁱz ∈ L.</li><li>PDA by final state ≡ PDA by empty stack ≡ CFG.</li><li>DCFLs are a proper subset of CFLs (wwᴿ is not deterministic).</li></ol>
<h2>Most asked 2-mark questions</h2>
<ol><li>Define DFA, NFA, ε-NFA.</li><li>Define ε-closure.</li><li>State the pumping lemma for regular languages.</li><li>Write a regular expression for a given language.</li><li>State Arden's theorem.</li><li>Define CFG, derivation, parse tree, ambiguity.</li><li>Define CNF and GNF.</li><li>Define a PDA and its two acceptance methods.</li><li>Define a Turing machine and an instantaneous description.</li><li>Differentiate DFA and NFA; PDA and TM.</li></ol>
<h2>Most asked 13-mark questions</h2>
<ol><li>Construct a DFA or NFA and convert NFA/ε-NFA to DFA.</li><li>Convert RE to ε-NFA, or FA to RE by state elimination.</li><li>Prove a language is not regular (pumping lemma).</li><li>Simplify a CFG and convert it to CNF and to GNF.</li><li>Construct a PDA, or convert CFG to PDA.</li><li>Design a Turing machine (aⁿbⁿ, aⁿbⁿcⁿ, palindromes, addition).</li></ol>
<h2>Final checklist</h2>
<table><tr><th>Day</th><th>Target</th></tr>
<tr><td>7 December</td><td>Module I and II: proofs, induction, DFA, NFA, ε-NFA, subset construction</td></tr>
<tr><td>8 December</td><td>Module III and IV: RE, conversions, pumping lemma, CFG, CNF, GNF</td></tr>
<tr><td>9 December</td><td>Module V and complete revision: PDA, CFG ↔ PDA, Turing machines</td></tr>
<tr><td>10 December</td><td>Formula and definition revision, then the examination</td></tr></table>
<p>Sleep before the exam. Write every construction on paper at least once; reading is not practice.</p>`,
    qa: [
      Q(2, 'Compare a PDA and a Turing machine.', 'A PDA has a stack and reads input left to right, accepting context-free languages; a TM has an infinite read-write tape and moves both ways, accepting recursively enumerable languages.'),
      Q(2, 'Differentiate a regular grammar and a context-free grammar.', 'Regular grammars allow only A → aB or A → a and match finite automata; CFGs allow any right side and match pushdown automata.'),
    ],
  },
];
