import { useEffect, useRef, useState } from 'react';
import { MODS } from './data/content.js';
import { T, store } from './lib.js';
import CourseSwitch from './components/CourseSwitch.jsx';
import Visits from './components/Visits.jsx';
import Tutor, { useTutor } from './components/Tutor.jsx';
import { AllView, Home, PaperView, SemView, Topic } from './components/Views.jsx';
import ReadingPrefs, { usePrefs } from './components/ReadingPrefs.jsx';
import PageToc from './components/PageToc.jsx';
import { ClockChip, ClockPanel, daysToExam, useStudyClock } from './components/StudyClock.jsx';

const routeOf = () => {
  const id = (location.hash || '#home').slice(1);
  return id === 'all' || id === 'paper' || id === 'sem' || T.some((t) => t.id === id) ? id : 'home';
};

export default function App() {
  const [cur, setCur] = useState(routeOf);
  const [done, setDone] = useState(() => new Set(store.get('nsc-done', [])));
  const [theme, setTheme] = useState(() => store.get('nsc-theme', 'day'));
  const [query, setQuery] = useState('');
  const [openMods, setOpenMods] = useState(() => store.get('nsc-mods', {}));
  useEffect(() => { store.set('nsc-mods', openMods); }, [openMods]);
  const [lastId, setLastId] = useState(() => store.get('nsc-last', ''));
  const [onlyTop, setOnlyTop] = useState(() => store.get('nsc-top', false));
  useEffect(() => { store.set('nsc-top', onlyTop); }, [onlyTop]);
  useEffect(() => {
    const id = requestAnimationFrame(() => { const a = document.querySelector('.nav a[aria-current=page]'); if (a) a.scrollIntoView({ block: 'nearest' }); });
    return () => cancelAnimationFrame(id);
  }, [cur]);
  useEffect(() => {
    const t = T.find((x) => x.id === cur);
    if (t) { setLastId(t.id); store.set('nsc-last', t.id); setOpenMods((o) => (o[t.mod] === false || o[t.mod] === undefined ? { ...o, [t.mod]: true } : o)); }
  }, [cur]);
  const [railOpen, setRailOpen] = useState(false);
  const search = useRef(null);
  const tutor = useTutor(cur);
  const topic = T.find((t) => t.id === cur);
  const clock = useStudyClock();
  const [clockOpen, setClockOpen] = useState(false);
  const [prefs, setPrefs] = usePrefs();
  const [prefsOpen, setPrefsOpen] = useState(false);
  const prefsBtn = useRef(null);
  const [announce, setAnnounce] = useState('');
  const firstRoute = useRef(true);
  const [readPct, setReadPct] = useState(0);
  const days = daysToExam();

  useEffect(() => {
    if (firstRoute.current) { firstRoute.current = false; return; }
    const h = document.querySelector('#view h1');
    if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); setAnnounce('Opened ' + h.textContent); }
    window.scrollTo(0, 0);
  }, [cur]);

  useEffect(() => { if (clock.mode !== 'focus' && clock.running) setClockOpen(true); }, [clock.mode]);

  useEffect(() => {
    const on = () => { const h = document.documentElement; const max = h.scrollHeight - innerHeight; setReadPct(max > 0 ? Math.min(100, (scrollY / max) * 100) : 0); };
    on(); addEventListener('scroll', on, { passive: true }); addEventListener('resize', on);
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); };
  }, [cur]);

  /* hash routing; #q-… links open and scroll to a paper answer without changing the view */
  useEffect(() => {
    const onHash = () => {
      const id = (location.hash || '').slice(1);
      if (id.startsWith('q-')) {
        const el = document.getElementById(id);
        if (el) {
          el.open = true;
          el.scrollIntoView({ block: 'start' });
          return;
        }
      }
      setCur(routeOf());
    };
    addEventListener('hashchange', onHash);
    return () => removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    store.set('nsc-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.title = (topic ? topic.title + ' · ' : '') + 'NSC semester notes';
    setRailOpen(false);
    scrollTo(0, 0);
  }, [cur, topic]);

  /* keys: j next, k previous, / search */
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.matches('input,textarea,select')) return;
      const i = T.findIndex((t) => t.id === cur);
      if (e.key === 'j' && T[i + 1]) location.hash = '#' + T[i + 1].id;
      if (e.key === 'k' && T[i - 1]) location.hash = '#' + T[i - 1].id;
      if (e.key === 'p') setClockOpen((o) => !o);
      if (e.key === '/') {
        e.preventDefault();
        search.current?.focus();
      }
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [cur]);

  const toggleDone = (id) => {
    const next = new Set(done);
    next.has(id) ? next.delete(id) : next.add(id);
    setDone(next);
    store.set('nsc-done', [...next]);
  };

  const f = query.trim().toLowerCase();
  const isOpen = (m) => !!f || onlyTop || (openMods[m] !== undefined ? openMods[m] : !!topic && topic.mod === m);
  const anyOpen = Object.keys(MODS).some((m) => T.some((t) => t.mod === m) && isOpen(m));
  const setAllMods = (v) => setOpenMods(Object.fromEntries(Object.keys(MODS).map((m) => [m, v])));
  const last = T.find((t) => t.id === lastId);
  const crumb = cur === 'sem' ? 'Semester paper (Dec 2025)' : cur === 'paper' ? 'CAT-2 paper (Oct 2025)' : cur === 'all' ? 'All notes, one page' : topic ? `${MODS[topic.mod]}  /  ${topic.title}` : 'CSD 3103 semester notes';
  const pct = Math.round((done.size / T.length) * 100);
  const sections = Object.keys(MODS)
    .map((m) => [m, T.filter((t) => t.mod === m && (!onlyTop || t.pr === 'Very High') && (!f || (t.title + ' ' + t.tags + ' ' + t.text).toLowerCase().includes(f)))])
    .filter(([, items]) => items.length);

  return (
    <>
      <a className="skip" href="#view" onClick={(e) => { e.preventDefault(); const v = document.getElementById('view'); if (v) { v.focus(); v.scrollIntoView(); } }}>Skip to content</a>
      <div className="shell">
        <aside className={'rail' + (railOpen ? ' open' : '')} aria-label="Topics">
          <div className="railhead">
            <a className="brand" href="#home">
              NSC Semester<small>CSD 3103 · Modules I–V</small>
            </a>
            <button type="button" className="railclose" aria-label="Close topics" onClick={() => setRailOpen(false)}>Close</button>
            <div className="railstats">
              {days >= 0 && <div className={'exam' + (days <= 3 ? ' soon' : '')}><b>{days === 0 ? 'Today' : days === 1 ? '1 day' : days + ' days'}</b><span>{days === 0 ? 'exam 9:15 to 12:30' : 'to exam · 16 Dec, 9:15'}</span></div>}
              <div className="prog" role="group" aria-label="Progress"><div className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={T.length} aria-valuenow={done.size} aria-label="Topics done"><i style={{ width: pct + '%' }} /></div><span>{done.size} of {T.length} done</span></div>
            </div>
            {last && last.id !== cur && (
              <a className="resume" href={'#' + last.id}><span className="rl">Continue</span><span className="rt">{last.title}</span></a>
            )}
            <input ref={search} type="search" placeholder="Search topics and notes" aria-label="Search notes" value={query} onChange={(e) => setQuery(e.target.value)} />
            <div className="railtools">
              <button type="button" className="topbtn" aria-pressed={onlyTop} onClick={() => setOnlyTop(!onlyTop)}>
                <span className="star" aria-hidden="true">★</span> Must-know <span className="cnt">{T.filter((t) => t.pr === 'Very High').length}</span>
              </button>
              <button type="button" className="textbtn" onClick={() => setAllMods(!anyOpen)}>{anyOpen ? 'Collapse all' : 'Expand all'}</button>
            </div>
          </div>
          <nav className="nav" aria-label="Topics by module">
            <h4>Revision</h4>
            <a href="#sem" aria-current={cur === 'sem' ? 'page' : undefined}><span className="ck sq" /><span>Semester paper Dec 2025, solved</span></a>
            <a href="#paper" aria-current={cur === 'paper' ? 'page' : undefined}><span className="ck sq" /><span>CAT-2 paper Oct 2025, solved</span></a>
            <a href="#all" aria-current={cur === 'all' ? 'page' : undefined}><span className="ck sq" /><span>All notes, one page</span></a>
            {sections.map(([m, items]) => {
              const all = T.filter((t) => t.mod === m);
              const nd = all.filter((t) => done.has(t.id)).length;
              const must = all.filter((t) => t.pr === 'Very High').length;
              return (
                <details key={m} className="mod" open={isOpen(m)} onToggle={(e) => { const v = e.currentTarget.open; if (v !== isOpen(m)) setOpenMods((o) => ({ ...(o || {}), [m]: v })); }}>
                  <summary>
                    <span className="mtitle">{MODS[m]}</span>
                    <span className="mcount" title={nd + ' of ' + all.length + ' done'}>{must > 0 && <span className="mstar" aria-hidden="true">★{must}</span>}<span className={nd === all.length ? 'all' : ''}>{nd}/{all.length}</span></span>
                  </summary>
                  <div className="modlist">
                    {items.map((t) => (
                      <a key={t.id} href={'#' + t.id} className={(done.has(t.id) ? 'done' : '') + (t.pr === 'Very High' ? ' pr-vh' : t.pr === 'High' ? ' pr-h' : '')} aria-current={cur === t.id ? 'page' : undefined}>
                        <span className="ck" aria-hidden="true" /><span>{t.title}{done.has(t.id) && <span className="sr"> (done)</span>}</span>
                        {t.pr === 'Very High' && <span className="prchip" title="Must-know"><span aria-hidden="true">★</span><span className="sr"> Very high priority</span></span>}
                        {t.pr === 'High' && <span className="sr">High priority</span>}
                      </a>
                    ))}
                  </div>
                </details>
              );
            })}
            {!sections.length && <p className="hint">No topic matches. Try another word.</p>}
          </nav>
          <p className="hint railfoot">★ = must-know topic. Keys: j next, k previous, / search, p study clock.</p>
        </aside>
        <div className={'scrim' + (railOpen ? ' on' : '')} onClick={() => setRailOpen(false)} />
        <main>
          <div className="top">
            <button className="btn" id="menu" aria-label="Open topics" onClick={() => setRailOpen(true)}>Topics</button>
            <div className="crumb">{crumb}</div>
            <ClockChip clock={clock} onOpen={() => setClockOpen(true)} />
            <CourseSwitch current="nsc" />
            <button className="btn sm themebtn" aria-label={theme === 'night' ? 'Switch to day paper' : 'Switch to night paper'} onClick={() => setTheme(theme === 'night' ? 'day' : 'night')}><span className="tw">{theme === 'night' ? 'Day paper' : 'Night paper'}</span><span className="tg" aria-hidden="true">{theme === 'night' ? '☀' : '☾'}</span></button>
            <button className="btn sm acct-top" onClick={tutor.acctClick}>{tutor.acct.label}</button>
            <button className="btn sm" ref={prefsBtn} onClick={() => setPrefsOpen(true)} aria-haspopup="dialog" aria-label="Reading settings"><span aria-hidden="true">Aa</span></button>
            <button className="btn pri" onClick={() => tutor.setOpen(!tutor.open)}><span className="lg">Ask tutor</span><span className="shortlbl">Tutor</span></button>
            <div className="readbar" aria-hidden="true"><i style={{ width: readPct + '%' }} /></div>
          </div>
          <div className="mainwrap">
          <article className="sheet" id="view" key={cur} tabIndex={-1} aria-label="Notes">
            {cur === 'sem' ? <SemView /> : cur === 'paper' ? <PaperView /> : cur === 'all' ? <AllView /> : topic ? <Topic t={topic} done={done} onToggleDone={toggleDone} onPractice={tutor.practice} /> : <Home done={done} />}
          </article>
          <PageToc routeKey={cur} />
          </div>
          <footer className="foot"><Visits site="nsc" /></footer>
        </main>
      </div>
      <Tutor tutor={tutor} />
      <ReadingPrefs prefs={prefs} setPrefs={setPrefs} open={prefsOpen} onClose={() => setPrefsOpen(false)} returnRef={prefsBtn} />
      <div className="sr" role="status" aria-live="polite">{announce}</div>
      <ClockPanel clock={clock} open={clockOpen} onClose={() => setClockOpen(false)} />
    </>
  );
}
