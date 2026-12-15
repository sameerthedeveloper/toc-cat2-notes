import { useEffect, useState } from 'react';

const slug = (t, i) => 'sec-' + (t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || i) + '-' + i;

/* "On this page": built from the headings in the article, with a scroll-spy and
   keyboard-reachable scrollable tables and code blocks. */
export default function PageToc({ routeKey }) {
  const [items, setItems] = useState([]);
  const [active, setActive] = useState('');
  const [wide, setWide] = useState(() => matchMedia('(min-width:1480px)').matches);
  const [openNarrow, setOpenNarrow] = useState(false);

  useEffect(() => {
    const m = matchMedia('(min-width:1480px)');
    const f = () => setWide(m.matches);
    m.addEventListener('change', f);
    return () => m.removeEventListener('change', f);
  }, []);

  useEffect(() => {
    const root = document.getElementById('view');
    if (!root) return undefined;
    const hs = [...root.querySelectorAll('h2')].filter((h) => h.textContent.trim());
    hs.forEach((h, i) => { if (!h.id) h.id = slug(h.textContent, i); });
    setItems(hs.map((h) => ({ id: h.id, text: h.textContent.trim() })));
    setActive('');
    root.querySelectorAll('table,pre').forEach((el) => {
      if (el.scrollWidth > el.clientWidth + 2 && !el.hasAttribute('tabindex')) {
        el.tabIndex = 0; el.setAttribute('role', 'region');
        el.setAttribute('aria-label', el.tagName === 'TABLE' ? 'Table, scrolls sideways' : 'Code or working, scrolls sideways');
      }
    });
    if (!hs.length || !('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((es) => {
      const v = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (v) setActive(v.target.id);
    }, { rootMargin: '-72px 0px -65% 0px' });
    hs.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, [routeKey]);

  if (items.length < 3) return null;
  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    el.tabIndex = -1; el.focus({ preventScroll: true });
    setActive(id);
  };
  return (
    <nav className="toc" aria-label="On this page">
      <details open={wide || openNarrow} onToggle={(e) => { if (!wide) setOpenNarrow(e.currentTarget.open); }}>
        <summary>On this page</summary>
        <ol>
          {items.map((it) => (
            <li key={it.id}><a href={'#' + it.id} onClick={(e) => go(e, it.id)} aria-current={active === it.id ? 'location' : undefined}>{it.text}</a></li>
          ))}
        </ol>
      </details>
    </nav>
  );
}
