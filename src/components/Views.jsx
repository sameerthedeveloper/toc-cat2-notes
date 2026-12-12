import { useState } from 'react';
import { MODS } from '../data/content.js';
import { PAPER } from '../data/paper.js';
import { SEM } from '../data/sem.js';
import { YT } from '../data/videos.js';
import { T } from '../lib.js';
import Html from './Html.jsx';
import { NoVideo, Vids, Wumpus } from './widgets.jsx';

const qid = (n) => 'q-' + n.replace(/\W/g, '');
const btnLink = { textDecoration: 'none' };
const MOD_NAME = (m) => MODS[m].split(' · ')[1];
const MOD_NUM = (m) => MODS[m].split(' · ')[0];

const Prio = ({ t }) => <span className={'prio' + (t.pr === 'Very High' ? ' vh' : '')}>{t.pr === 'Very High' ? 'Very high priority' : t.pr + ' priority'}</span>;
const Tag = ({ t }) => <span className={'tag' + (t.pr === 'Very High' ? ' vh' : '')}>{t.pr}</span>;
const Meta = ({ t }) => (
  <div className="meta"><span className="mod">{MOD_NUM(t.mod)}: {MOD_NAME(t.mod)}</span><Prio t={t} /></div>
);
const Lessons = ({ id }) => (YT[id] ? <Vids id={id} /> : <NoVideo />);

const PLAN = [
  ['2026-12-12', '12 Dec', 'Modules I and II', 'AI, agents, problem formulation, learning, search, A*, hill climbing, annealing', 'm1-1'],
  ['2026-12-13', '13 Dec', 'Modules III, IV and V', 'Logic, unification, planning, minimax, alpha-beta, expert systems, then the Dec 2025 paper', 'm3-4'],
  ['2026-12-14', '14 Dec', 'Exam day, 9:15 to 12:30', 'Formulas and definitions from the appendix only. Eat, sleep, go.', 'apx'],
];
const DRILL = [
  ['I', 'Agent types with diagram, supervised vs unsupervised, TSP by dynamic programming', 'm1-2'],
  ['II', 'BFS and DFS traces, A* table, hill climbing and simulated annealing on N-Queens', 'm2-7'],
  ['III', 'Truth tables, unification, resolution proof, Wumpus reasoning, semantic net', 'm3-4'],
  ['IV', 'Blocks world goal stack, GraphPlan levels and mutex, partial-order plan', 'm4-5'],
  ['V', 'Minimax and alpha-beta on a tree, tic-tac-toe, expert-system architecture', 'm5-2'],
];

export function Home({ done = new Set() }) {
  const day = new Date().toISOString().slice(0, 10);
  const mods = Object.keys(MODS).filter((m) => m !== 'apx').map((m) => {
    const ts = T.filter((t) => t.mod === m);
    return { m, ts, n: ts.filter((t) => done.has(t.id)).length, next: ts.find((t) => !done.has(t.id)) || ts[0] };
  });
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <div className="meta"><span className="pill f">CSD 3102</span><span className="pill">Semester V</span><span className="pill">Exam · 14 Dec 2026 · 9:15 to 12:30</span></div>
          <h1>Artificial Intelligence: semester-end notes</h1>
          <p>All five modules, {T.length - 1} topics plus a revision appendix. Definitions you can reproduce, worked search, logic, planning and game-tree problems, and last year’s semester paper solved in full.</p>
          <div className="row hero-cta">
            <a className="btn pri" href="#sem" style={btnLink}>Open the Dec 2025 paper, solved</a>
            <a className="btn" href="#m1-1" style={btnLink}>Start with Module I</a>
          </div>
        </div>
        <figure className="hero-cave">
          <Wumpus auto />
          <figcaption>The agent only knows what it has sensed. After each move it works out which rooms are certainly safe (green) and where the pits and the wumpus must be. Play it yourself in <a href="#m3-3">Wumpus world</a>.</figcaption>
        </figure>
      </section>

      <h2>Three days, one plan</h2>
      <div className="plan" style={{ gridTemplateColumns: 'repeat(3,minmax(0,1fr))' }}>
        {PLAN.map(([d, lab, what, detail, id]) => (
          <a key={d} href={'#' + id} className={'planday' + (d === day ? ' today' : d < day ? ' past' : '')} style={btnLink}>
            <span className="pd">{lab}{d === day ? ' · today' : ''}</span>
            <b>{what}</b>
            <span className="pt">{detail}</span>
          </a>
        ))}
      </div>
      <div className="tip"><b>Study clock.</b> Press the clock in the top bar (or <code>p</code>): 25 minutes of focus, then a 5-minute break with a breathing guide; every fourth break is 15 minutes. It keeps running if you change page or reload.</div>

      <h2>Modules</h2>
      <div className="modgrid">
        {mods.map(({ m, ts, n, next }) => (
          <a key={m} href={'#' + next.id} className="modcard" style={btnLink}>
            <span className="mn">{MOD_NUM(m)}</span>
            <b>{MOD_NAME(m)}</b>
            <span className="bar"><i style={{ width: (100 * n) / ts.length + '%' }} /></span>
            <span className="mc">{n} of {ts.length} done · next: {next.title}</span>
          </a>
        ))}
      </div>

      <h2>Problems to practise on paper</h2>
      <table>
        <tbody>
          <tr><th>Module</th><th>Drill</th></tr>
          {DRILL.map(([m, d, id]) => <tr key={m}><td>{m}</td><td><a href={'#' + id}>{d}</a></td></tr>)}
        </tbody>
      </table>
      <div className="tip"><b>Scoring.</b> Write the definition first, then the diagram, then the steps, then one worked example. For search, logic and planning problems every line of the derivation carries marks: show the open list, the substitution, the clause used or the operator applied.</div>
      <div className="tip"><b>Videos.</b> Most topic pages embed video lessons, each labelled with its channel. Where no lesson exists the page says so.</div>
      <div className="tip"><b>AI tutor.</b> Open "Ask tutor" (top right). It reads the topic you are on, can quiz you, write fresh problems and mark your answer. Sign in with a free Puter account on first use.</div>
      <div className="pager">
        <a className="btn" href="#apx" style={btnLink}>Revision appendix</a>
        <a className="btn pri" href="#sem" style={btnLink}>Last year’s semester paper</a>
      </div>
    </>
  );
}

export function Topic({ t, done, onToggleDone, onPractice }) {
  const [filter, setFilter] = useState('All');
  const i = T.indexOf(t);
  const prev = T[i - 1], next = T[i + 1];
  const isDone = done.has(t.id);
  return (
    <>
      <Meta t={t} />
      <h1>{t.title}</h1>
      <Lessons id={t.id} />
      <Html html={t.body} />
      <hr className="rule" />
      <h2>Exam questions</h2>
      <div className="tabs" role="group" aria-label="Filter by marks">
        {['All', 2, 5, 13].map((m) => (
          <button key={m} aria-pressed={filter === String(m)} onClick={() => setFilter(String(m))}>{m === 'All' ? 'All' : m + ' marks'}</button>
        ))}
      </div>
      {t.qa.map((q, j) => (
        <details key={j} className="qa" hidden={filter !== 'All' && String(q.m) !== filter}>
          <summary><span className="mk">{q.m} marks</span><span>{q.q}</span></summary>
          <div className="ans">
            <Html html={q.a} />
            <p><button className="btn sm" onClick={() => onPractice(q.q)}>Try answering, then get marked</button></p>
          </div>
        </details>
      ))}
      <div className="pager">
        <button className="btn donebtn" aria-pressed={isDone} onClick={() => onToggleDone(t.id)}>{isDone ? 'Marked done' : 'Mark as done'}</button>
        <span className="pager-links">
          {prev && <a className="btn" style={btnLink} href={'#' + prev.id}>Previous: {prev.title}</a>}
          {next && <a className="btn pri" style={btnLink} href={'#' + next.id}>Next: {next.title}</a>}
        </span>
      </div>
    </>
  );
}

function PaperBody({ paper, pre }) {
  const all = paper.flatMap((p) => p.qs);
  return (
    <>
      <ol className="order">
        {all.map((q) => (
          <li key={q.n}><a href={'#' + qid(pre + q.n)}>Q{q.n}</a><span className="tag">{q.m} marks</span></li>
        ))}
      </ol>
      {paper.map((p) => (
        <div key={p.part} style={{ display: 'contents' }}>
          <h2>{p.part}</h2>
          {p.qs.map((q) => (
            <details key={q.n} className="qa" id={qid(pre + q.n)} open>
              <summary>
                <span className="mk">Q{q.n} · {q.m}</span>
                <span>{q.or ? 'OR: ' : ''}<span dangerouslySetInnerHTML={{ __html: q.q }} /> {q.kl && <span className="kl">{q.kl}</span>}</span>
              </summary>
              <div className="ans"><Html html={q.a} /></div>
            </details>
          ))}
        </div>
      ))}
    </>
  );
}

export function SemView() {
  return (
    <>
      <div className="meta"><span className="mod">CSD 3102 · Semester end · 4 December 2025 · 100 marks · 3 hours</span></div>
      <h1>Last year’s semester paper, solved</h1>
      <p>Every question from the December 2025 paper, answered the way you should write it. In Parts B and C you answer one of each OR pair.</p>
      <div className="tip"><b>What it tells you.</b> Part A is ten definitions across all five modules. Part B is almost entirely worked problems: a Travelling Salesman table, A* on a small graph, DFS on an 18-node tree, simulated annealing on N-Queens, GraphPlan and blocks-world pseudocode. Part C is a tic-tac-toe game tree with minimax and alpha-beta, or continuous planning for a factory. Practise one search trace, one game tree and one planning answer by hand.</div>
      <PaperBody paper={SEM} pre="s" />
    </>
  );
}

export function PaperView() {
  return (
    <>
      <div className="meta"><span className="mod">CSD 3102 · CAT-2 · 28 October 2025 · 50 marks · 90 minutes</span></div>
      <h1>CAT-2 paper with full answers</h1>
      <p>The October 2025 CAT-2 paper (Modules III and IV). Questions marked OR are alternatives: you answer one of each pair. The marks beside each answer show how the 8 or 16 marks are usually split.</p>
      <div className="tip"><b>What it tells you.</b> The paper tests: knowledge-based agents, forward and backward chaining, predicate logic, the Wumpus world, knowledge representation and semantic networks, the simple planning agent, means-ends analysis, partial-order planning, dynamic environments and job-shop scheduling, continuous planning and the vacuum world.</div>
      <PaperBody paper={PAPER} pre="" />
    </>
  );
}

export function AllView() {
  return (
    <>
      <h1>All notes, one page</h1>
      <p>Every topic, worked example and 2/5/13-mark answer in one scroll, then last year’s paper. Use Ctrl+F to find anything.</p>
      <div className="row">
        <button className="btn pri" onClick={() => print()}>Print or save as PDF</button>
      </div>
      <ol className="order">
        {T.map((t) => <li key={t.id}><a href={'#' + t.id}>{t.title}</a><Tag t={t} /></li>)}
      </ol>
      {T.map((t) => (
        <section key={t.id} className="all-sec">
          <Meta t={t} />
          <h1>{t.title}</h1>
          <Lessons id={t.id} />
          <Html html={t.body} />
          <h2>Exam questions</h2>
          {t.qa.map((q, j) => (
            <details key={j} className="qa" open>
              <summary><span className="mk">{q.m} marks</span><span>{q.q}</span></summary>
              <div className="ans"><Html html={q.a} /></div>
            </details>
          ))}
          <hr className="rule" />
        </section>
      ))}
      <section className="all-sec"><SemView /></section>
      <section className="all-sec"><PaperView /></section>
    </>
  );
}
