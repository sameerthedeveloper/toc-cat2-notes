import { useCallback, useEffect, useRef, useState } from 'react';

/* YouTube IFrame API wrapper with a custom control bar.
   Controls: play/pause, back/forward 10 s, seek bar, time, previous/next lesson, speed,
   volume and mute, loop, captions, theatre width, fullscreen, open on YouTube.
   Keys (when the player has focus): space or k, j and l, left and right, up and down, m, f, c, t, comma and period for speed. */
let apiPromise;
function loadApi() {
  if (window.YT && window.YT.Player) return Promise.resolve(window.YT);
  if (!apiPromise) {
    apiPromise = new Promise((res) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => { prev && prev(); res(window.YT); };
      const s = document.createElement('script');
      s.src = 'https://www.youtube.com/iframe_api';
      s.async = true;
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

const RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
const fmt = (s) => {
  s = Math.max(0, Math.floor(s || 0));
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), x = s % 60;
  return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0');
};
const KEY = (id) => 'nsc-vpos-' + id;

const I = {
  play: <path d="M8 5v14l11-7z" />,
  pause: <path d="M6 5h4v14H6zM14 5h4v14h-4z" />,
  back: <path d="M12 5V2L7 6l5 4V7a5 5 0 1 1-5 5H5a7 7 0 1 0 7-7z" />,
  fwd: <path d="M12 5V2l5 4-5 4V7a5 5 0 1 0 5 5h2a7 7 0 1 1-7-7z" />,
  prev: <path d="M6 6h2v12H6zM9.5 12 18 18V6z" />,
  next: <path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z" />,
  vol: <path d="M3 9v6h4l5 4V5L7 9zM16 8a5 5 0 0 1 0 8M18.5 5.5a9 9 0 0 1 0 13" />,
  mute: <path d="M3 9v6h4l5 4V5L7 9zM16 9l5 6M21 9l-5 6" />,
  loop: <path d="M17 2l4 4-4 4V7H5v3H3V6a2 2 0 0 1 2-2h12zM7 22l-4-4 4-4v3h12v-3h2v4a2 2 0 0 1-2 2H7z" />,
  cc: <path d="M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm2.5 5.5a2 2 0 0 0 0 3M13.5 10.5a2 2 0 0 0 0 3" />,
  wide: <path d="M2 7h20v10H2z" />,
  full: <path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />,
  yt: <path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5" />,
};
const Ic = ({ n, fill }) => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill={fill ? 'currentColor' : 'none'} stroke={fill ? 'none' : 'currentColor'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">{I[n]}</svg>
);

export default function YtPlayer({ id, title, onPrev, onNext, hasPrev, hasNext, onEnded, wide, onWide }) {
  const box = useRef(null), host = useRef(null), pl = useRef(null), tick = useRef(0), hideT = useRef(0);
  const [ready, setReady] = useState(false);
  const [st, setSt] = useState(-1);
  const [cur, setCur] = useState(0), [dur, setDur] = useState(0), [buf, setBuf] = useState(0);
  const [rate, setRate] = useState(1), [vol, setVol] = useState(100), [muted, setMuted] = useState(false);
  const [loop, setLoop] = useState(false), [cc, setCc] = useState(false);
  const [menu, setMenu] = useState(false), [ui, setUi] = useState(true), [drag, setDrag] = useState(null), [fs, setFs] = useState(false);
  const [flash, setFlash] = useState('');
  const endRef = useRef(onEnded); endRef.current = onEnded;
  const loopRef = useRef(loop); loopRef.current = loop;

  const say = useCallback((t) => { setFlash(t); clearTimeout(say.t); say.t = setTimeout(() => setFlash(''), 900); }, []);

  useEffect(() => {
    let dead = false;
    loadApi().then((YT) => {
      if (dead || !host.current) return;
      const start = Number(localStorage.getItem(KEY(id))) || 0;
      const el = document.createElement('div');
      host.current.appendChild(el);
      pl.current = new YT.Player(el, {
        videoId: id,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { controls: 0, rel: 0, modestbranding: 1, playsinline: 1, iv_load_policy: 3, disablekb: 1, fs: 0, autoplay: 1, start: start > 5 ? Math.floor(start) - 2 : 0, origin: location.origin },
        events: {
          onReady: (e) => { setReady(true); setDur(e.target.getDuration()); e.target.playVideo(); },
          onStateChange: (e) => {
            setSt(e.data);
            if (e.data === 1 || e.data === 3) setDur(e.target.getDuration());
            if (e.data === 0) { localStorage.removeItem(KEY(id)); if (loopRef.current) { e.target.seekTo(0); e.target.playVideo(); } else endRef.current && endRef.current(); }
          },
          onPlaybackRateChange: (e) => setRate(e.data),
        },
      });
    });
    return () => {
      dead = true; clearInterval(tick.current);
      try { const t = pl.current && pl.current.getCurrentTime && pl.current.getCurrentTime(); if (t > 5) localStorage.setItem(KEY(id), String(t)); pl.current && pl.current.destroy(); } catch (e) { /* player already gone */ }
      pl.current = null;
    };
  }, [id]);

  useEffect(() => {
    if (!ready) return;
    tick.current = setInterval(() => {
      const p = pl.current; if (!p || !p.getCurrentTime) return;
      setCur(p.getCurrentTime()); setBuf(p.getVideoLoadedFraction ? p.getVideoLoadedFraction() : 0);
      const d = p.getDuration(); if (d) setDur(d);
      setMuted(p.isMuted()); setVol(p.getVolume());
    }, 250);
    return () => clearInterval(tick.current);
  }, [ready]);

  useEffect(() => {
    const f = () => setFs(document.fullscreenElement === box.current);
    document.addEventListener('fullscreenchange', f);
    return () => document.removeEventListener('fullscreenchange', f);
  }, []);

  const playing = st === 1 || st === 3;
  const toggle = () => { const p = pl.current; if (!p) return; (p.getPlayerState() === 1 ? p.pauseVideo() : p.playVideo()); };
  const seekTo = (t) => { const p = pl.current; if (!p) return; const x = Math.min(Math.max(0, t), dur || t); p.seekTo(x, true); setCur(x); };
  const skip = (d) => { const p = pl.current; if (!p) return; seekTo(p.getCurrentTime() + d); say((d > 0 ? '+' : '') + d + ' s'); };
  const setSpeed = (r) => { const p = pl.current; if (!p) return; p.setPlaybackRate(r); setRate(r); say(r + 'x'); };
  const stepSpeed = (d) => { const i = RATES.indexOf(rate); const n = RATES[Math.min(RATES.length - 1, Math.max(0, (i < 0 ? 2 : i) + d))]; setSpeed(n); };
  const setVolume = (v) => { const p = pl.current; if (!p) return; p.setVolume(v); if (v > 0 && p.isMuted()) p.unMute(); setVol(v); };
  const toggleMute = () => { const p = pl.current; if (!p) return; if (p.isMuted()) { p.unMute(); say('Sound on'); } else { p.mute(); say('Muted'); } };
  const toggleCc = () => {
    const p = pl.current; if (!p) return; const n = !cc; setCc(n);
    try { if (n) { p.loadModule('captions'); p.setOption('captions', 'track', { languageCode: 'en' }); } else p.unloadModule('captions'); } catch (e) { /* no captions for this video */ }
    say(n ? 'Captions on (if the video has them)' : 'Captions off');
  };
  const toggleFs = () => {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (box.current.requestFullscreen) box.current.requestFullscreen();
    else if (host.current && host.current.querySelector('iframe') && host.current.querySelector('iframe').webkitEnterFullscreen) host.current.querySelector('iframe').webkitEnterFullscreen();
  };

  const onKey = (e) => {
    if (e.target.tagName === 'INPUT' && e.target.type === 'range' && ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
    const k = e.key; let used = true;
    if (k === ' ' || k === 'k') toggle();
    else if (k === 'j') skip(-10); else if (k === 'l') skip(10);
    else if (k === 'ArrowLeft') skip(-5); else if (k === 'ArrowRight') skip(5);
    else if (k === 'ArrowUp') { setVolume(Math.min(100, vol + 10)); say('Volume ' + Math.min(100, vol + 10)); }
    else if (k === 'ArrowDown') { setVolume(Math.max(0, vol - 10)); say('Volume ' + Math.max(0, vol - 10)); }
    else if (k === 'm') toggleMute(); else if (k === 'f') toggleFs(); else if (k === 'c') toggleCc();
    else if (k === 't') onWide(!wide); else if (k === 'Escape' && wide) onWide(false); else if (k === '.' || k === '>') stepSpeed(1); else if (k === ',' || k === '<') stepSpeed(-1);
    else if (k === 'Home') seekTo(0); else if (/^[0-9]$/.test(k) && dur) seekTo(dur * Number(k) / 10);
    else used = false;
    if (used) e.preventDefault();
  };

  const wake = () => { setUi(true); clearTimeout(hideT.current); hideT.current = setTimeout(() => { if (pl.current && pl.current.getPlayerState && pl.current.getPlayerState() === 1) setUi(false); }, 2600); };
  const shown = ui || !playing || menu || drag !== null;
  const val = drag !== null ? drag : cur;

  return (
    <div ref={box} className={'ytp' + (wide ? ' wide' : '') + (shown ? '' : ' idle') + (fs ? ' full' : '')} tabIndex={0} onKeyDown={onKey} onMouseMove={wake} onTouchStart={wake} role="group" data-title={title} aria-label={'Video player: ' + title}>
      <div className="ytscreen" onClick={() => { box.current.focus(); toggle(); wake(); }} onDoubleClick={toggleFs}>
        <div ref={host} className="ythost" />
        {!ready && <div className="ytload">Loading player…</div>}
        {ready && st === 2 && <div className="ytbig" aria-hidden="true"><Ic n="play" fill /></div>}
        {flash && <div className="ytflash" role="status">{flash}</div>}
      </div>
      <div className="ytbar" onClick={(e) => e.stopPropagation()}>
        <div className="ytseek">
          <div className="ytrail"><i className="b" style={{ width: buf * 100 + '%' }} /><i className="p" style={{ width: (dur ? val / dur : 0) * 100 + '%' }} /></div>
          <input type="range" min="0" max={dur || 1} step="0.5" value={val} aria-label="Seek" aria-valuetext={fmt(val) + ' of ' + fmt(dur)}
            onChange={(e) => setDrag(Number(e.target.value))}
            onPointerUp={() => { if (drag !== null) { seekTo(drag); setDrag(null); } }}
            onKeyUp={(e) => { if (drag !== null && e.key.startsWith('Arrow')) { seekTo(drag); setDrag(null); } }} />
        </div>
        <div className="ytrow">
          <button type="button" className="ytb" onClick={onPrev} disabled={!hasPrev} aria-label="Previous lesson" title="Previous lesson"><Ic n="prev" fill /></button>
          <button type="button" className="ytb big" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'} title="Play or pause (space)"><Ic n={playing ? 'pause' : 'play'} fill /></button>
          <button type="button" className="ytb" onClick={onNext} disabled={!hasNext} aria-label="Next lesson" title="Next lesson"><Ic n="next" fill /></button>
          <button type="button" className="ytb" onClick={() => skip(-10)} aria-label="Back 10 seconds" title="Back 10 s (j)"><Ic n="back" /></button>
          <button type="button" className="ytb" onClick={() => skip(10)} aria-label="Forward 10 seconds" title="Forward 10 s (l)"><Ic n="fwd" /></button>
          <span className="ytime">{fmt(val)} / {fmt(dur)}</span>
          <span className="ytgap" />
          <label className="ytvol" title="Volume (up and down arrows)">
            <button type="button" className="ytb" onClick={toggleMute} aria-label={muted ? 'Unmute' : 'Mute'}><Ic n={muted || vol === 0 ? 'mute' : 'vol'} /></button>
            <input type="range" min="0" max="100" value={muted ? 0 : vol} onChange={(e) => setVolume(Number(e.target.value))} aria-label="Volume" />
          </label>
          <span className="ytmenuwrap">
            <button type="button" className="ytb txt" onClick={() => setMenu(!menu)} aria-haspopup="true" aria-expanded={menu} aria-label={'Playback speed ' + rate + 'x'} title="Speed (comma and period)">{rate}x</button>
            {menu && (
              <ul className="ytmenu" role="menu">
                {RATES.map((r) => (
                  <li key={r}><button type="button" role="menuitemradio" aria-checked={r === rate} className={r === rate ? 'on' : ''} onClick={() => { setSpeed(r); setMenu(false); }}>{r === 1 ? 'Normal' : r + 'x'}</button></li>
                ))}
              </ul>
            )}
          </span>
          <button type="button" className={'ytb' + (cc ? ' on' : '')} onClick={toggleCc} aria-pressed={cc} aria-label="Captions" title="Captions (c)"><Ic n="cc" /></button>
          <button type="button" className={'ytb' + (loop ? ' on' : '')} onClick={() => { setLoop(!loop); say(loop ? 'Loop off' : 'Loop on'); }} aria-pressed={loop} aria-label="Loop this lesson" title="Loop"><Ic n="loop" /></button>
          <button type="button" className={'ytb ytwide' + (wide ? ' on' : '')} onClick={() => onWide(!wide)} aria-pressed={wide} aria-label={wide ? 'Exit theater mode' : 'Theater mode'} title="Theater mode (t)"><Ic n="wide" /></button>
          <a className="ytb" href={'https://www.youtube.com/watch?v=' + id + (cur > 3 ? '&t=' + Math.floor(cur) + 's' : '')} target="_blank" rel="noopener noreferrer" aria-label="Open on YouTube" title="Open on YouTube"><Ic n="yt" /></a>
          <button type="button" className="ytb" onClick={toggleFs} aria-label={fs ? 'Exit full screen' : 'Full screen'} title="Full screen (f)"><Ic n="full" /></button>
        </div>
      </div>
      <p className="ythelp">Keys: space play or pause, j and l skip 10 s, arrows 5 s and volume, comma and period change speed, c captions, f full screen, 0 to 9 jump, t theater mode.</p>
    </div>
  );
}
