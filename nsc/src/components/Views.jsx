import { useState } from 'react';
import { MODS } from '../data/content.js';
import { PAPER } from '../data/paper.js';
import { SEM } from '../data/sem.js';
import { T } from '../lib.js';
import Html from './Html.jsx';
import { YT } from '../data/videos.js';
import { NoVideo, Rsa, Vids } from './widgets.jsx';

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
  ['2026-12-15', '15 Dec', 'Everything, in marks order', 'Morning: RSA, Diffie–Hellman, ECC, MAC, hash, signatures. Noon: S-DES, DES, AES, modes. Afternoon: Kerberos, PKI, PGP, IPsec, TLS. Evening: Module I, number theory, the Dec 2025 paper.', 'm3-2'],
  ['2026-12-16', '16 Dec', 'Exam day, 9:15 to 12:30', 'Formulas and definitions from the appendix only. Eat, pray, go.', 'apx'],
];
const DRILL = [
  ['I', 'Extended Euclid (inverse of 11 mod 26), CRT, Playfair and Hill by hand, OSI diagram, CIA triad application', 'm1-5'],
  ['II', 'S-DES keys and encryption, DES and AES diagrams, all five modes with formulas', 'm2-2'],
  ['III', 'RSA and Diffie–Hellman numericals, ECC point addition, key distribution methods', 'm3-2'],
  ['IV', 'ECDSA and DSA example, MAC and hash diagrams, MD5 and SHA steps', 'm4-11'],
  ['V', 'Kerberos messages, X.509 and PKI, PGP flow, IPsec AH/ESP and modes, TLS handshake', 'm5-1'],
];

export function Home({ done = new Set() }) {
  const day = new Date().toISOString().slice(0, 10);
  const mods = Object.keys(MODS).filter((m) => m !== 'apx' && m !== 'cmp').map((m) => {
    const ts = T.filter((t) => t.mod === m);
    return { m, ts, n: ts.filter((t) => done.has(t.id)).length, next: ts.find((t) => !done.has(t.id)) || ts[0] };
  });
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <div className="meta"><span className="pill f">CSD 3103</span><span className="pill">Semester V</span><span className="pill">Exam · 16 Dec 2026 · 9:15 to 12:30</span></div>
          <h1>Network security and cryptography: semester-end notes</h1>
          <p>All five modules, {T.length - 2} topics plus comparisons and a revision appendix. Definitions, diagrams, worked numericals and 2-, 5-, 8- and 16-mark answers, and last year’s semester paper solved in full. Every calculation runs here: RSA, Diffie–Hellman, elliptic curve points, MD5, SHA, HMAC and modular inverses.</p>
          <div className="row hero-cta">
            <a className="btn pri" href="#sem" style={btnLink}>Open the Dec 2025 paper, solved</a>
            <a className="btn" href="#m1-1" style={btnLink}>Start with Module I</a>
          </div>
        </div>
        <figure className="hero-cave">
          <Rsa />
          <figcaption>An RSA question running live. Change any number and every step updates: n, φ(n), d, the square-and-multiply table for C, and the decryption back to M. More calculators sit inside the topics.</figcaption>
        </figure>
      </section>

      <h2>Two days, one plan</h2>
      <div className="plan" style={{ gridTemplateColumns: 'repeat(2,minmax(0,1fr))' }}>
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
      <div className="tip"><b>Scoring.</b> Part A is ten 2-mark definitions, Part B is four 16-mark answers (each with an OR, often split 10 + 6 or 8 + 8), Part C is one 16-mark question. In a numerical, every line carries marks: list the givens, show each step, then check your answer. Draw a labelled diagram whenever the question says “neat diagram”.</div>
      <div className="tip"><b>Paper pattern.</b> December 2025 asked: OSI framework, extended Euclid, CIA in a hospital, S-DES, block cipher modes, MAC, message digest, hash for software downloads, key-exchange threats, signature steps, ECDSA, Kerberos, key authority and certificates, public announcement and directory. Expect the same topics with new numbers.</div>
      <div className="tip"><b>AI tutor.</b> Open "Ask tutor" (top right). It reads the topic you are on, can quiz you, write fresh numericals and mark your answer. Sign in with a free Puter account on first use.</div>
      <div className="pager">
        <a className="btn" href="#apx" style={btnLink}>Formulas and checklist</a>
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
        {['All', 2, 5, 6, 8, 10, 16].map((m) => (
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
      <div className="meta"><span className="mod">CSD 3103 · Semester end · 6 December 2025 · 100 marks · 3 hours</span></div>
      <h1>Last year’s semester paper, solved</h1>
      <p>Every question from the December 2025 paper, answered the way you should write it. In Parts B and C you answer one of each OR pair.</p>
      <div className="tip"><b>What it tells you.</b> Part A is ten definitions from all five modules. Part B pairs a short numerical or application (extended Euclid, CIA, MAC, message digest) with a long explanation (OSI, hash use, key-exchange threats, signature, Kerberos, key distribution). Part C is the block-cipher modes comparison or a full S-DES encryption. The S-DES and the modular-inverse answers below are worked line by line: practise them with a different key.</div>
      <Vids id="sem" />
      <PaperBody paper={SEM} pre="s" />
    </>
  );
}

export function PaperView() {
  return (
    <>
      <div className="meta"><span className="mod">CSD 3103 · CAT-2 · 29 October 2025 · 50 marks · 90 minutes</span></div>
      <h1>CAT-2 paper with full answers</h1>
      <p>The October 2025 CAT-2 paper (Modules III and IV). Questions marked OR are alternatives: you answer one of each pair. The marks beside each answer show how the 8 or 16 marks are usually split.</p>
      <div className="tip"><b>What it tells you.</b> Part A is definitions from both modules. Part B pairs Module III (public key principles, ECC, man in the middle) with Module IV (SHA, MAC, hash types). Part C is always a numerical: RSA or Diffie–Hellman.</div>
      <Vids id="paper" />
      <PaperBody paper={PAPER} pre="" />
    </>
  );
}

export function AllView() {
  return (
    <>
      <h1>All notes, one page</h1>
      <p>Every topic, worked example and 2/5/8/16-mark answer in one scroll, then last year’s paper. Use Ctrl+F to find anything.</p>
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
