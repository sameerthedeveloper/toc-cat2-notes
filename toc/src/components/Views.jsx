import { useState } from 'react';
import { MODS } from '../data/content.js';
import { PAPER } from '../data/paper.js';
import { SEM } from '../data/sem.js';
import { YT } from '../data/videos.js';
import { HOME_ORDER, T } from '../lib.js';
import Html from './Html.jsx';
import { HeroTape, Vids } from './widgets.jsx';

const Pill = ({ t }) => <span className={'pill pr' + (t.pr === 'Very High' ? ' f' : '')}>{t.pr}</span>;
const qid = (n) => 'q-' + n.replace(/\W/g, '');
const btnLink = { textDecoration: 'none' };

const PLAN = [
  ['2026-12-07', '7 Dec', 'Modules I and II', 'Proofs, induction, DFA, NFA, ε-NFA, subset construction', 'm1-1'],
  ['2026-12-08', '8 Dec', 'Modules III and IV', 'Regular expressions, conversions, pumping lemma, CFG, CNF, GNF', 'm3-0'],
  ['2026-12-09', '9 Dec', 'Module V and full revision', 'PDA, CFG ↔ PDA, DPDA, Turing machines, then write out the Dec 2025 paper', 'm5-1'],
  ['2026-12-10', '10 Dec', 'Exam day', 'Formulas and definitions from the appendix only. Eat, sleep, go.', 'apx'],
];
const DRILL = [
  ['I', 'Mathematical induction and formal proofs', 'm1-4'],
  ['II', 'DFA, NFA, ε-NFA construction and conversions', 'm2-5'],
  ['III', 'RE construction, state elimination, pumping lemma', 'm3-3'],
  ['IV', 'CFG construction, derivations, parse trees, CNF, GNF', 'm4-4'],
  ['V', 'PDA construction, CFG ↔ PDA, Turing machine design', 'm5-5'],
];

export function Home({ done = new Set() }) {
  const day = new Date().toISOString().slice(0, 10);
  const mods = Object.keys(MODS).filter((m) => m !== 'apx').map((m) => {
    const ts = T.filter((t) => t.mod === m);
    return { m, ts, n: ts.filter((t) => done.has(t.id)).length, next: ts.find((t) => !done.has(t.id)) || ts[0] };
  });
  return (
    <>
      <div className="hero">
        <div className="meta"><span className="pill f">CSD 3101</span><span className="pill">Semester V</span><span className="pill">Exam · 10 Dec 2026</span></div>
        <h1>Theory of Computation: semester-end notes</h1>
        <p>All five modules, {T.length - 1} topics plus a revision appendix. Definitions you can reproduce, solved problems on the topics that carry the marks, simulators you can poke, and Neso Academy and 4G Silver Academy lessons on every page.</p>
        <div className="row"><a className="btn pri" href="#sem" style={btnLink}>Open last year’s semester paper, solved</a></div>
      </div>
      <HeroTape />

      <h2>Three days, one plan</h2>
      <div className="plan">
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
            <span className="mn">{MODS[m].split(' · ')[0]}</span>
            <b>{MODS[m].split(' · ')[1]}</b>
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
      <div className="tip"><b>Scoring.</b> TOC marks go to visible steps. Write the machine or grammar after each transformation, name the rule you applied, and finish by testing one short string.</div>
      <div className="tip"><b>AI tutor.</b> "Ask tutor" (top right) reads the topic you are on, quizzes you, writes fresh problems and marks your answer. Sign in with a free Puter account the first time.</div>
      <div className="pager">
        <a className="btn" href="#apx" style={btnLink}>Revision appendix</a>
        <a className="btn pri" href="#m1-1" style={btnLink}>Start with Module I</a>
      </div>
    </>
  );
}

const Meta = ({ t }) => (
  <div className="meta"><span className={'pill' + (t.pr === 'Very High' ? ' f' : '')}>{t.pr} priority</span><span className="pill">{MODS[t.mod]}</span></div>
);

export function Topic({ t, done, onToggleDone, onPractice }) {
  const [filter, setFilter] = useState('All');
  const i = T.indexOf(t);
  const prev = T[i - 1], next = T[i + 1];
  const isDone = done.has(t.id);
  return (
    <>
      <Meta t={t} />
      <h1>{t.title}</h1>
      {YT[t.id] && <Vids id={t.id} />}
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
        <span style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {prev && <a className="btn" style={btnLink} href={'#' + prev.id}>← {prev.title}</a>}
          {next && <a className="btn pri" style={btnLink} href={'#' + next.id}>{next.title} →</a>}
        </span>
      </div>
    </>
  );
}

function PaperBody({ paper, pre }) {
  return (
    <>
      <ol className="order">
        {paper.flatMap((p) => p.qs).map((q) => (
          <li key={q.n}><a href={'#' + qid(pre + q.n)}>Q{q.n}</a><span className="pill pr">{q.m} marks</span></li>
        ))}
      </ol>
      {paper.map((p) => (
        <div key={p.part} style={{ display: 'contents' }}>
          <h2>{p.part}</h2>
          {p.qs.map((q) => (
            <details key={q.n} className="qa" id={qid(pre + q.n)} open>
              <summary><span className="mk">Q{q.n} · {q.m}</span><span dangerouslySetInnerHTML={{ __html: q.q }} /></summary>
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
      <div className="meta"><span className="pill f">Semester end · Dec 2025</span><span className="pill">CSD 3101 · 100 marks · 3 hours</span></div>
      <h1>Last year’s semester paper, solved</h1>
      <p>The 2 December 2025 paper, every question answered the way you should write it. In Parts B and C you answer one of each OR pair.</p>
      <div className="tip"><b>What it tells you.</b> Every module is tested. Part A is ten definitions, one per course outcome. Part B repeats the classics: induction proofs, DFA and NFA design, subset construction, Arden’s theorem, Thompson’s construction, pumping lemmas, ambiguity and GNF. Part C is a PDA or a Turing machine with a full trace. Practise one of each.</div>
      <div className="tip"><b>Two printing errors to note in the exam.</b> Q14a(ii) asks for aabab, but the grammar only makes aⁿb, so say it cannot be derived and prove ambiguity with aab. Q12b’s figure is read as written in the answer; state your reading.</div>
      <PaperBody paper={SEM} pre="s" />
    </>
  );
}

export function PaperView() {
  return (
    <>
      <div className="meta"><span className="pill f">CAT-2 · Oct 2025</span><span className="pill">CSD 3101 · 50 marks · 90 min</span></div>
      <h1>CAT-2 paper with full answers</h1>
      <p>The October 2025 CAT-2 paper (Modules III to V). Questions marked OR are alternatives: you answer one of each pair.</p>
      <div className="tip"><b>What it tells you.</b> The paper tests: pumping lemma (regular), GNF, CNF, unambiguous grammar, CFG design, properties of regular languages, CFL pumping lemma, PDA and Turing machine. These are the same topics ranked “very high” in the notes.</div>
      <PaperBody paper={PAPER} pre="" />
    </>
  );
}

export function AllView() {
  return (
    <>
      <h1>All notes, one page</h1>
      <p>Every topic, worked example and 2/5/13-mark answer in one scroll. Use Ctrl+F to find anything.</p>
      <div className="row">
        <a className="btn pri" href={'../TOC-CAT2-notes.pdf'} download="TOC-CAT2-notes.pdf" style={btnLink}>Download PDF (offline)</a>
        <button className="btn" onClick={() => print()}>Print / Save as PDF</button>
      </div>
      <ol className="order">
        {T.map((t) => <li key={t.id}><a href={'#' + t.id}>{t.title}</a><Pill t={t} /></li>)}
      </ol>
      {T.map((t) => (
        <section key={t.id} style={{ marginTop: '3.5em' }}>
          <Meta t={t} />
          <h1>{t.title}</h1>
          {YT[t.id] && <Vids id={t.id} />}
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
      <section style={{ marginTop: '3.5em' }}><SemView /></section>
      <section style={{ marginTop: '3.5em' }}><PaperView /></section>
    </>
  );
}
