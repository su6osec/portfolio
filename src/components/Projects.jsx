import { useEffect, useMemo, useState } from 'react';
import { FALLBACK_REPOS, FEATURED } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

// Featured P/01–P/03 + live GitHub index: search/filter, localStorage
// cache (1h), static fallback when the API is unreachable.
export default function Projects() {
  const [repos, setRepos] = useState(null); // null = loading
  const [query, setQuery] = useState('');
  const [lang, setLang] = useState('');

  useEffect(() => {
    let cancelled = false;
    const applyRepos = (data) => {
      if (cancelled) return;
      setRepos(data.filter((r) => !r.fork && !r.archived && !r.private &&
        !['portfolio', 'su6osec'].includes(r.name.toLowerCase())));
    };
    (async () => {
      const KEY = 'su6osec:repos:v2';
      let cached = null;
      try { cached = JSON.parse(localStorage.getItem(KEY)); } catch { /* ignore */ }
      if (cached?.data) {
        applyRepos(cached.data);
        if (Date.now() - cached.at < 36e5) return;
      }
      try {
        const res = await fetch('https://api.github.com/users/su6osec/repos?per_page=100&sort=updated', {
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!res.ok) throw new Error(res.status);
        const data = await res.json();
        try { localStorage.setItem(KEY, JSON.stringify({ at: Date.now(), data })); } catch { /* ignore */ }
        applyRepos(data);
      } catch {
        if (!cancelled) setRepos((prev) => prev ?? FALLBACK_REPOS);
      }
    })();
    return () => { cancelled = true; };
  }, []);

  const langs = useMemo(
    () => [...new Set((repos ?? []).map((r) => r.language).filter(Boolean))].sort(),
    [repos]
  );
  const list = useMemo(() => {
    const q = query.toLowerCase();
    return (repos ?? []).filter((r) =>
      (!lang || r.language === lang) &&
      (r.name + ' ' + (r.description || '') + ' ' + (r.topics || []).join(' ')).toLowerCase().includes(q));
  }, [repos, query, lang]);

  return (
    <section className="section relative overflow-hidden" id="projects">
      <div className="wrap relative mx-auto w-full">
        <SectionHead code="S/04 // Projects" title="Projects" meta="Selected // GitHub" />
        <div className="featured grid">
          {FEATURED.map((p) => (
            <a className="project-card reveal block min-w-0" href={p.href} target="_blank" rel="noopener" key={p.code}>
              <div className="pc-top flex items-center justify-between gap-[14px]">
                <span className="pc-code font-mono uppercase">{p.code}</span>
                <span className="label-sm font-mono uppercase">{p.label}</span>
                <span className="arrow" aria-hidden="true">↗</span>
              </div>
              <h3 className="break-words">{p.title}</h3>
              <p>{p.desc}</p>
            </a>
          ))}
        </div>
        <p className="subhead reveal flex items-center gap-[10px] font-mono uppercase">
          <span className="sq shrink-0" aria-hidden="true" />GitHub // Live index
        </p>
        <div className="toolbar reveal flex flex-wrap items-center gap-[10px]">
          <label className="search flex min-w-[220px] flex-1 items-center gap-[9px]">
            <span aria-hidden="true">⌕</span>
            <input
              id="projectSearch" type="search" placeholder="Search projects" aria-label="Search projects"
              className="w-full font-mono uppercase" value={query} onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <select id="langFilter" aria-label="Filter by language" className="font-mono uppercase" value={lang} onChange={(e) => setLang(e.target.value)}>
            <option value="">All languages</option>
            {langs.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
          <span className="count font-mono uppercase" id="projectCount" role="status">
            {repos === null ? '' : `${list.length} project${list.length === 1 ? '' : 's'}`}
          </span>
        </div>
        <div className="projects grid" id="projectGrid" aria-live="polite">
          {repos === null ? (
            <p className="muted">Loading…</p>
          ) : list.length ? (
            list.map((r, i) => (
              <article className="project min-w-0" key={r.name}>
                <span className="proj-code font-mono uppercase">G/{String(i + 1).padStart(2, '0')}</span>
                <h3 className="break-words">
                  <a href={r.html_url} target="_blank" rel="noopener">{r.name} ↗</a>
                </h3>
                <p>{r.description || 'View on GitHub.'}</p>
                <div className="meta flex flex-wrap gap-4 font-mono uppercase">
                  {r.language && <span className="lang">{r.language}</span>}
                  <span>★ {r.stargazers_count ?? 0}</span>
                  <span>⑂ {r.forks_count ?? 0}</span>
                  {r.homepage && <a href={r.homepage} target="_blank" rel="noopener">Live site ↗</a>}
                </div>
              </article>
            ))
          ) : (
            <p className="muted">No matches.</p>
          )}
        </div>
      </div>
    </section>
  );
}
