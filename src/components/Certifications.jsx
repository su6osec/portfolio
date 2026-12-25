import { useMemo, useState } from 'react';
import { CERTS } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

const TIERS = [
  ['', 'All'],
  ['advanced', 'Advanced'],
  ['intermediate', 'Intermediate'],
  ['foundational', 'Foundational'],
];

export default function Certifications() {
  const [query, setQuery] = useState('');
  const [tier, setTier] = useState('');
  const list = useMemo(() => {
    const q = query.toLowerCase();
    return CERTS.filter((c) => (!tier || c[2] === tier) && (c[0] + c[1]).toLowerCase().includes(q));
  }, [query, tier]);

  return (
    <section className="section relative overflow-hidden" id="certifications">
      <div className="wrap relative mx-auto w-full">
        <SectionHead code="S/06 // Certifications" title="Certifications" meta="Credentials // 11" />
        <div className="toolbar reveal flex flex-wrap items-center gap-[10px]">
          <label className="search flex min-w-[220px] flex-1 items-center gap-[9px]">
            <span aria-hidden="true">⌕</span>
            <input
              id="certSearch" type="search" placeholder="Search certifications" aria-label="Search certifications"
              className="w-full font-mono uppercase" value={query} onChange={(e) => setQuery(e.target.value)}
            />
          </label>
          <div className="chips flex flex-wrap gap-2" role="group" aria-label="Filter by level">
            {TIERS.map(([value, label]) => (
              <button
                key={label}
                className={`chip inline-flex items-center font-mono uppercase${tier === value ? ' active' : ''}`}
                data-tier={value}
                onClick={() => setTier(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="cert-rows" id="certGrid">
          {list.map((c, i) => (
            <article className="cert-row grid items-baseline" key={c[0]}>
              <span className="cert-code font-mono uppercase">C/{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{c[0]}</h3>
                <p className="cert-issuer font-mono uppercase">{c[1]}</p>
              </div>
              <span className="cert-date whitespace-nowrap font-mono uppercase">{c[3] || ''}</span>
            </article>
          ))}
        </div>
        <p className="muted" id="certEmpty" hidden={list.length > 0}>No matches.</p>
      </div>
    </section>
  );
}
