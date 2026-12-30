import { useEffect, useState } from 'react';
import { NAV } from '../data/content.js';

// Editorial nav: serif wordmark, plain text links with vermilion underline
// sweep, theme toggle, underlined Resume. Mobile: two unequal lines that
// morph to an ×, opening a full editorial menu panel.
export default function Nav({ onToast }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState(
    () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')
  );

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function applyTheme(next) {
    document.documentElement.dataset.theme = next;
    document.documentElement.style.colorScheme = next;
    // Mobile browser chrome must follow the chosen theme, not the OS.
    document.getElementById('theme-color')
      ?.setAttribute('content', next === 'dark' ? '#101014' : '#F6F1E9');
    setTheme(next);
  }

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch { /* storage blocked */ }
    onToast?.(next === 'dark' ? 'Dark mode on' : 'Light mode on');
  }

  // Until the visitor makes an explicit choice, follow live OS changes
  // (e.g. a phone's scheduled dark mode). A stored choice always wins.
  useEffect(() => {
    const mq = matchMedia('(prefers-color-scheme: dark)');
    const onChange = (e) => {
      let stored = null;
      try { stored = localStorage.getItem('theme'); } catch { /* storage blocked */ }
      if (stored !== 'light' && stored !== 'dark') {
        applyTheme(e.matches ? 'dark' : 'light');
      }
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const dark = theme === 'dark';
  return (
    <header className={`header${scrolled ? ' scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="Deepanshu Chauhan — home" onClick={() => setOpen(false)}>
          Deepanshu <em>Chauhan</em>
        </a>
        <nav className="links" aria-label="Primary">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} className="u-link">{label}</a>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            type="button"
            className="theme-btn"
            aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={dark}
            onClick={toggleTheme}
          >
            <svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true" focusable="false">
              {dark ? (
                <g fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8" />
                </g>
              ) : (
                <path d="M20.5 14.5A8.5 8.5 0 1 1 9.5 3.5a7 7 0 0 0 11 11z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
              )}
            </svg>
          </button>
          <a className="resume-link u-link" href="/Resume.pdf" target="_blank" rel="noopener">
            Resume <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className={`menu-btn${open ? ' open' : ''}`}
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="menu-line line-a" aria-hidden="true" />
            <span className="menu-line line-b" aria-hidden="true" />
          </button>
        </div>
      </div>
      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobile-menu" hidden={!open}>
        <nav className="wrap" aria-label="Mobile">
          {NAV.map(([id, label], i) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              <span className="mm-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              {label}
            </a>
          ))}
          <a href="/Resume.pdf" target="_blank" rel="noopener" onClick={() => setOpen(false)}>
            <span className="mm-num" aria-hidden="true">↗</span>
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
