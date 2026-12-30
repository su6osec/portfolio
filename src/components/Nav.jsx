import { useEffect, useState } from 'react';
import { NAV } from '../data/content.js';

// Editorial nav: serif wordmark, plain text links with vermilion underline
// sweep, ⌘K palette hint, underlined Resume. Mobile: two unequal lines
// that morph to an ×, opening a full editorial menu panel. Dark only.
export default function Nav({ onOpenPalette }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.classList.remove('no-scroll');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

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
            className="palette-btn"
            aria-label="Open command palette"
            aria-haspopup="dialog"
            onClick={onOpenPalette}
          >
            <span className="palette-hint">Search</span>
            <kbd aria-hidden="true">⌘K</kbd>
          </button>
          <a className="resume-link u-link" href="/Resume.pdf" target="_blank" rel="noopener noreferrer">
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
          <a href="/Resume.pdf" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
            <span className="mm-num" aria-hidden="true">↗</span>
            Resume
          </a>
        </nav>
      </div>
    </header>
  );
}
