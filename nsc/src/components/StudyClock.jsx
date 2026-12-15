import { useEffect, useRef, useState } from 'react';
import { reduceMotion, store } from '../lib.js';

/* Pomodoro study clock: 25-minute focus blocks, 5-minute breaks, a 15-minute break after every fourth block.
   State lives in localStorage and the end time is absolute, so a reload or a closed tab does not lose the timer. */
export const MODES = {
  focus: { label: 'Focus', min: 25 },
  short: { label: 'Short break', min: 5 },
  long: { label: 'Long break', min: 15 },
};
const KEY = 'nsc-clock';
const today = () => new Date().toISOString().slice(0, 10);
const fresh = () => ({ mode: 'focus', running: false, endAt: 0, left: MODES.focus.min * 60, cycle: 0, day: today(), blocks: 0, auto: true, sound: true });
const mmss = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const TIPS = [
  'Look at something 20 feet away for 20 seconds.',
  'Drink a glass of water.',
  'Stand up and roll your shoulders five times.',
  'Close your eyes and let your jaw relax.',
  'Walk to the window and back.',
  'Stretch your wrists and fingers.',
  'Say aloud the last definition you read. No notes.',
];

function chime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    [[660, 0], [880, 0.22], [990, 0.44]].forEach(([f, t]) => {
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.18, ctx.currentTime + t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + 0.5);
      o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + t); o.stop(ctx.currentTime + t + 0.55);
    });
    setTimeout(() => ctx.close(), 1500);
  } catch { /* no audio */ }
}

export function useStudyClock() {
  const [s, setS] = useState(() => {
    const v = { ...fresh(), ...store.get(KEY, {}) };
    return v.day === today() ? v : { ...v, day: today(), blocks: 0 };
  });
  const [, tick] = useState(0);
  const sRef = useRef(s);
  sRef.current = s;
  const save = (v) => { setS(v); store.set(KEY, v); };
  const remaining = s.running ? Math.max(0, (s.endAt - Date.now()) / 1000) : s.left;

  const go = (mode, cur, autostart) => {
    const left = MODES[mode].min * 60;
    return { ...cur, mode, left, running: autostart, endAt: autostart ? Date.now() + left * 1000 : 0 };
  };

  const finish = () => {
    const c = sRef.current;
    if (c.sound) chime();
    let next;
    if (c.mode === 'focus') {
      const cycle = c.cycle + 1, blocks = c.blocks + 1;
      next = go(cycle % 4 === 0 ? 'long' : 'short', { ...c, cycle, blocks }, c.auto);
    } else next = go('focus', c, false);
    try {
      if ('Notification' in window && Notification.permission === 'granted') new Notification(c.mode === 'focus' ? 'Focus block done. Take a break.' : 'Break over. Back to the notes.');
    } catch { /* blocked */ }
    save(next);
  };

  useEffect(() => {
    if (!s.running) return undefined;
    const id = setInterval(() => {
      if (Date.now() >= sRef.current.endAt) finish();
      else tick((x) => x + 1);
    }, 500);
    return () => clearInterval(id);
  }, [s.running, s.endAt]);

  /* the tab title shows the clock while it runs */
  useEffect(() => {
    const base = document.title.replace(/^\d\d:\d\d (Focus|Break) · /, '');
    document.title = s.running ? `${mmss(remaining)} ${s.mode === 'focus' ? 'Focus' : 'Break'} · ${base}` : base;
  });

  return {
    ...s, remaining, total: MODES[s.mode].min * 60, mmss,
    start: () => save({ ...s, running: true, endAt: Date.now() + remaining * 1000 }),
    pause: () => save({ ...s, running: false, left: remaining, endAt: 0 }),
    reset: () => save(go(s.mode, s, false)),
    skip: () => finish(),
    setMode: (m) => save(go(m, s, false)),
    toggle: (k) => save({ ...s, [k]: !s[k] }),
  };
}

function Ring({ frac, size = 168 }) {
  const r = size / 2 - 9, c = 2 * Math.PI * r;
  return (
    <svg className="ring" width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-bg" />
      <circle cx={size / 2} cy={size / 2} r={r} className="ring-fg" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} transform={`rotate(-90 ${size / 2} ${size / 2})`} />
    </svg>
  );
}

/* Chip in the top bar; opens the panel. */
export function ClockChip({ clock, onOpen }) {
  const isBreak = clock.mode !== 'focus';
  return (
    <button className={'btn sm clockchip' + (clock.running ? ' on' : '') + (isBreak ? ' brk' : '')} onClick={onOpen} aria-label={`Study clock: ${MODES[clock.mode].label}, ${clock.mmss(clock.remaining)} left`}>
      <span className="dot" aria-hidden="true" />{clock.running || clock.remaining < clock.total ? clock.mmss(clock.remaining) : <><span className="cw">Study clock</span><span className="cs">Study</span></>}
    </button>
  );
}

export function ClockPanel({ clock, open, onClose }) {
  const [tip, setTip] = useState(0);
  useEffect(() => { if (open) setTip(Math.floor(Math.random() * TIPS.length)); }, [open, clock.mode]);
  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [open]);
  if (!open) return null;
  const isBreak = clock.mode !== 'focus';
  const frac = 1 - clock.remaining / clock.total;
  const askNotify = () => { try { Notification.requestPermission(); } catch { /* unsupported */ } };
  return (
    <div className="clockwrap" role="dialog" aria-label="Study clock" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={'clockpanel' + (isBreak ? ' brk' : '')}>
        <div className="clockhead">
          <b>Study clock</b>
          <button className="btn sm" onClick={onClose} aria-label="Close study clock">Close</button>
        </div>
        <div className="tabs" role="group" aria-label="Mode">
          {Object.entries(MODES).map(([k, m]) => <button key={k} aria-pressed={clock.mode === k} onClick={() => clock.setMode(k)}>{m.label} {m.min}</button>)}
        </div>
        <div className="clockface">
          {isBreak && clock.running && !reduceMotion() ? <div className="breath" aria-hidden="true"><i /></div> : null}
          <Ring frac={frac} />
          <div className="clocktime">
            <span className="t">{clock.mmss(clock.remaining)}</span>
            <span className="m">{MODES[clock.mode].label}</span>
          </div>
        </div>
        {isBreak ? (
          <p className="relax"><b>{clock.running && !reduceMotion() ? 'Breathe with the circle: in 4, hold 4, out 4, hold 4.' : 'Break time.'}</b> {TIPS[tip]}</p>
        ) : (
          <p className="relax">One topic, one block. Phone face down. When the bell rings, stop mid-sentence and take the break.</p>
        )}
        <div className="row" style={{ justifyContent: 'center' }}>
          {clock.running ? <button className="btn pri" onClick={clock.pause}>Pause</button> : <button className="btn pri" onClick={clock.start}>{clock.remaining < clock.total ? 'Resume' : 'Start'}</button>}
          <button className="btn" onClick={clock.reset}>Reset</button>
          <button className="btn" onClick={clock.skip}>{isBreak ? 'Skip break' : 'Finish block'}</button>
        </div>
        <div className="cycle" aria-label={`${clock.cycle % 4} of 4 focus blocks before the long break`}>
          {[0, 1, 2, 3].map((i) => <span key={i} className={i < clock.cycle % 4 ? 'on' : ''} />)}
          <small>{clock.blocks} focus block{clock.blocks === 1 ? '' : 's'} today · {clock.blocks * 25} minutes</small>
        </div>
        <div className="row mini" style={{ justifyContent: 'center', gap: 14 }}>
          <label><input type="checkbox" checked={clock.auto} onChange={() => clock.toggle('auto')} /> Start breaks automatically</label>
          <label><input type="checkbox" checked={clock.sound} onChange={() => clock.toggle('sound')} /> Bell</label>
          {'Notification' in window && Notification.permission === 'default' && <button className="btn sm" onClick={askNotify}>Notify me</button>}
        </div>
      </div>
    </div>
  );
}

/* Exam countdown */
export const EXAM = new Date(2026, 11, 16);
export function daysToExam() {
  const t = new Date(); t.setHours(0, 0, 0, 0);
  return Math.round((EXAM - t) / 86400000);
}
