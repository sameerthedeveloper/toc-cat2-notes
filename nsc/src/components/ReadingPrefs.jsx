import { useEffect, useRef, useState } from 'react';
import { store } from '../lib.js';

const KEY = 'nsc-prefs';
export const DEFAULTS = { size: 'm', spacing: 'normal', font: 'system', contrast: 'normal', motion: 'system', width: 'normal' };
const OPTS = [
  ['size', 'Text size', [['s', 'Small'], ['m', 'Default'], ['l', 'Large'], ['xl', 'Largest']]],
  ['spacing', 'Line spacing', [['tight', 'Tight'], ['normal', 'Default'], ['loose', 'Roomy']]],
  ['font', 'Typeface', [['system', 'System'], ['hyper', 'Hyperlegible'], ['serif', 'Serif'], ['mono', 'Monospace']]],
  ['contrast', 'Contrast', [['normal', 'Default'], ['high', 'High']]],
  ['width', 'Line length', [['narrow', 'Narrow'], ['normal', 'Default'], ['wide', 'Wide']]],
  ['motion', 'Motion', [['system', 'Follow system'], ['reduce', 'Reduce']]],
];

export function usePrefs() {
  const [p, setP] = useState(() => ({ ...DEFAULTS, ...store.get(KEY, {}) }));
  useEffect(() => {
    const d = document.documentElement.dataset;
    d.ts = p.size; d.ls = p.spacing; d.font = p.font; d.contrast = p.contrast; d.motion = p.motion; d.width = p.width;
    store.set(KEY, p);
  }, [p]);
  return [p, setP];
}

export default function ReadingPrefs({ prefs, setPrefs, open, onClose, returnRef }) {
  const box = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const first = box.current && box.current.querySelector('button, input');
    first && first.focus();
    const key = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); onClose(); return; }
      if (e.key !== 'Tab' || !box.current) return;
      const f = [...box.current.querySelectorAll('button:not([disabled])')];
      if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', key);
    return () => { document.removeEventListener('keydown', key); returnRef && returnRef.current && returnRef.current.focus(); };
  }, [open]);
  if (!open) return null;
  return (
    <div className="prefwrap" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="prefpanel" ref={box} role="dialog" aria-modal="true" aria-labelledby="pref-h">
        <div className="prefhead">
          <h2 id="pref-h">Reading settings</h2>
          <button type="button" className="btn sm" onClick={onClose}>Done</button>
        </div>
        <p className="prefnote">Saved on this device. They apply to every page of these notes.</p>
        {OPTS.map(([k, label, items]) => (
          <fieldset key={k} className="prefset">
            <legend>{label}</legend>
            <div className="prefseg" role="radiogroup" aria-label={label}>
              {items.map(([v, t]) => (
                <button key={v} type="button" role="radio" aria-checked={prefs[k] === v} className={prefs[k] === v ? 'on' : ''} onClick={() => setPrefs((p) => ({ ...p, [k]: v }))}>{t}</button>
              ))}
            </div>
          </fieldset>
        ))}
        <p className="prefsample">Sample: A block cipher encrypts 64 bits at a time. C = E(K, P).</p>
        <button type="button" className="btn" onClick={() => setPrefs({ ...DEFAULTS })}>Reset to defaults</button>
      </div>
    </div>
  );
}
