import { useEffect, useState } from 'react';
import { NAV } from '../data/content.js';
import MuseLogo from './MuseLogo.jsx';
import ScrambleText from './ScrambleText.jsx';

// Numbered pill nav, NO borders on nav items (hover/active fill only),
// animated Muse companion logo, light/dark toggle persisted, mobile menu.
export default function Nav({ onToast }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const [theme, setTheme] = useState(
    () => document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );

  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }),
      { rootMargin: '-40% 0px -55%' }
    );
    document.querySelectorAll('main section[id]').forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    try { localStorage.setItem('theme', next); } catch { /* storage blocked */ }
    setTheme(next);
    onToast?.(next === 'dark' ? 'Dark mode on' : 'Light mode on');
  }

  const dark = theme === 'dark';
  return (
    <header className="header sticky top-0">
      <div className="wrap nav flex items-center">
        <a className="brand flex items-center gap-[11px] whitespace-nowrap" href="#top" aria-label="Deepanshu Chauhan — home">
          <MuseLogo />
          <span className="brand-name">Deepanshu <em>Chauhan</em></span>
        </a>
        <nav className={`links flex flex-nowrap${open ? ' open' : ''}`} id="navLinks" aria-label="Primary" onClick={(e) => { if (e.target.tagName === 'A') setOpen(false); }}>
          {NAV.map(([id, num, label]) => (
            <a key={id} href={`#${id}`} aria-label={label} className={active === id ? 'active' : undefined}>
              <span className="nav-num">{num}</span><ScrambleText>{label}</ScrambleText>
            </a>
          ))}
          <a className="mobile-resume" href="/Resume.pdf" target="_blank" rel="noopener" aria-label="Resume">
            <ScrambleText>Resume</ScrambleText><span aria-hidden="true">↗</span>
          </a>
        </nav>
        <div className="nav-actions flex shrink-0 items-center gap-2">
          <button
            className="icon-btn grid place-items-center"
            id="themeBtn"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={dark}
            onClick={toggleTheme}
          >
            <span className="sun" aria-hidden="true">☀</span><span className="moon" aria-hidden="true">☾</span>
          </button>
          <a className="btn btn-small desktop-only" href="/Resume.pdf" target="_blank" rel="noopener" aria-label="Resume">
            <ScrambleText>Resume</ScrambleText><span aria-hidden="true">↗</span>
          </a>
          <button
            className="icon-btn menu-btn"
            id="menuBtn"
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen(!open)}
          >
            {open ? '✕' : '☰'}
          </button>
        </div>
      </div>
    </header>
  );
}
