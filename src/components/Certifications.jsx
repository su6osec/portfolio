import { useState } from 'react';
import { CERTS } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

// Top 5 shown by default, in display order; the rest behind a toggle.
const TOP = [
  'Certified AppSec Pentester (CAPen)',
  'Certified Cloud Security Practitioner – AWS (CCSP-AWS)',
  'Google Cybersecurity Professional Certificate',
  'Cybersecurity in the Cloud Specialization',
  'Claude Certified Architect – Professional (Generative AI)',
];

export default function Certifications() {
  const [showAll, setShowAll] = useState(false);
  const top = TOP.map((name) => CERTS.find((c) => c[0] === name)).filter(Boolean);
  const rest = CERTS.filter((c) => !TOP.includes(c[0]));
  const list = showAll ? [...top, ...rest] : top;

  return (
    <section className="section relative overflow-hidden" id="certifications">
      <div className="wrap relative mx-auto w-full">
        <SectionHead title="Certifications" />
        <div className="cert-rows" id="certGrid">
          {list.map(([name, issuer, , date, url, linkLabel]) => (
            <article className="cert-row grid items-baseline" key={name}>
              <div>
                <h3>{name}</h3>
                <p className="cert-issuer font-mono uppercase">{issuer}</p>
                {url && (
                  <p className="cert-link">
                    <a href={url} target="_blank" rel="noopener">{linkLabel || 'Verify credential'} ↗</a>
                  </p>
                )}
              </div>
              <span className="cert-date whitespace-nowrap font-mono uppercase">{date || ''}</span>
            </article>
          ))}
        </div>
        {rest.length > 0 && (
          <button
            type="button"
            className="btn btn-ghost cert-toggle inline-flex items-center"
            aria-expanded={showAll}
            onClick={() => setShowAll((v) => !v)}
          >
            {showAll ? 'Show fewer certifications' : `Show all ${CERTS.length} certifications`}
          </button>
        )}
      </div>
    </section>
  );
}
