import { useEffect, useMemo, useRef, useState } from 'react';
import { EMAIL, SOCIALS } from '../data/content.js';

// ⌘K command palette — minimal dark editorial overlay, no library.
// Fuzzy subsequence filter, arrows/Enter/Esc, focus trap, focus returns
// to the element that opened it. Transform/opacity animation only.

function fuzzy(query, text) {
  const q = query.toLowerCase().replace(/\s+/g, '');
  if (!q) return true;
  const t = text.toLowerCase();
  let i = 0;
  for (const ch of t) {
    if (ch === q[i]) i += 1;
    if (i === q.length) return true;
  }
  return false;
}

// Mounted only while open (App renders it conditionally), so query and
// selection state start fresh on every open without reset effects.
export default function CommandPalette({ onClose, onCopyEmail }) {
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const [mounted, setMounted] = useState(false);
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const returnFocusRef = useRef(null);

  const actions = useMemo(() => {
    const jump = (id) => () => {
      const el = document.getElementById(id);
      if (!el) { window.location.href = `/#${id}`; return; }
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', `#${id}`);
    };
    const ext = (url) => () => window.open(url, '_blank', 'noopener');
    return [
      { label: 'Selected work', group: 'Jump to', run: jump('work') },
      { label: 'Experience', group: 'Jump to', run: jump('experience') },
      { label: 'Skills', group: 'Jump to', run: jump('skills') },
      { label: 'Certifications', group: 'Jump to', run: jump('certifications') },
      { label: 'Writing', group: 'Jump to', run: jump('writing') },
      { label: 'Case study — authdiff', group: 'Read', run: () => { window.location.href = '/work/authdiff'; } },
      { label: 'Case study — iam-pathfinder', group: 'Read', run: () => { window.location.href = '/work/iam-pathfinder'; } },
      { label: 'About', group: 'Jump to', run: jump('about') },
      { label: 'Contact', group: 'Jump to', run: jump('contact') },
      { label: `Copy email — ${EMAIL}`, group: 'Action', run: onCopyEmail },
      { label: 'Download résumé (PDF)', group: 'Action', run: ext('/Resume.pdf') },
      ...SOCIALS.map(([name, url]) => ({
        label: `Open ${name}`,
        group: 'Elsewhere',
        run: ext(url),
      })),
      {
        label: 'Back to top',
        group: 'Jump to',
        run: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
      },
    ];
  }, [onCopyEmail]);

  const results = useMemo(
    () => actions.filter((a) => fuzzy(query, `${a.label} ${a.group}`)),
    [actions, query]
  );

  useEffect(() => {
    returnFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const raf = requestAnimationFrame(() => {
      setMounted(true);
      inputRef.current?.focus();
    });
    return () => {
      cancelAnimationFrame(raf);
      setMounted(false);
      document.body.style.overflow = prevOverflow;
      returnFocusRef.current?.focus?.();
    };
  }, []);

  useEffect(() => {
    listRef.current
      ?.querySelector('[aria-selected="true"]')
      ?.scrollIntoView({ block: 'nearest' });
  }, [active]);

  function run(action) {
    onClose();
    // Let the overlay leave before scrolling/opening, so focus and
    // smooth-scroll are not fighting the closing animation.
    setTimeout(() => action?.run(), 60);
  }

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((v) => Math.min(v + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((v) => Math.max(v - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === 'Tab') {
      // Focus trap: the input is the only tabbable element by design
      // (options are reached with arrows), so keep focus in the dialog.
      e.preventDefault();
      inputRef.current?.focus();
    }
  }

  return (
    <div
      className={`palette-backdrop${mounted ? ' open' : ''}`}
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        className="palette"
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onKeyDown={onKeyDown}
      >
        <input
          ref={inputRef}
          className="palette-input"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-list"
          aria-activedescendant={results[active] ? `palette-opt-${active}` : undefined}
          aria-label="Search actions"
          placeholder="Jump to work, copy email, open GitHub…"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setActive(0); }}
          autoComplete="off"
          spellCheck="false"
        />
        {results.length > 0 ? (
          <ul className="palette-list" id="palette-list" role="listbox" ref={listRef}>
            {results.map((a, i) => (
              <li key={a.label} role="presentation">
                <button
                  type="button"
                  id={`palette-opt-${i}`}
                  role="option"
                  aria-selected={i === active}
                  tabIndex={-1}
                  className={`palette-item${i === active ? ' active' : ''}`}
                  onMouseEnter={() => setActive(i)}
                  onClick={() => run(a)}
                >
                  <span className="p-num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  {a.label}
                  <span className="p-group">{a.group}</span>
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="palette-empty">Nothing matches “{query}”.</p>
        )}
        <div className="palette-foot" aria-hidden="true">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
