import { useEffect } from 'react';

// Case-study page (/work/authdiff, /work/iam-pathfinder). Same dark
// editorial system as the home page; per-route title/meta/canonical are
// set here for SPA navigation and baked into prerendered HTML at build
// time (scripts/prerender.mjs) for crawlers and direct loads.

function setMeta(selector, attr, value) {
  document.querySelector(selector)?.setAttribute(attr, value);
}

export default function CaseStudy({ study, artefact }) {
  useEffect(() => {
    document.title = study.metaTitle;
    setMeta('meta[name="description"]', 'content', study.metaDesc);
    setMeta('link[rel="canonical"]', 'href', `https://su6osec.vercel.app/work/${study.slug}`);
    setMeta('meta[property="og:title"]', 'content', study.metaTitle);
    setMeta('meta[property="og:description"]', 'content', study.metaDesc);
    setMeta('meta[property="og:url"]', 'content', `https://su6osec.vercel.app/work/${study.slug}`);
    setMeta('meta[name="twitter:title"]', 'content', study.metaTitle);
    setMeta('meta[name="twitter:description"]', 'content', study.metaDesc);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [study]);

  return (
    <main id="main" className="wrap case">
      <p className="label case-kicker">{study.kicker}</p>
      <h1 className="case-title"><em>{study.title}</em></h1>
      <p className="case-lede">{study.lede}</p>
      <p className="case-links">
        <a className="u-link strong" href={study.href} target="_blank" rel="noopener noreferrer">
          View on GitHub <span aria-hidden="true">↗</span>
        </a>
        <a className="u-link" href="/#work">← All selected work</a>
      </p>
      {artefact}
      {study.sections.map(([heading, body]) => (
        <section className="case-section" key={heading} aria-label={heading}>
          <h2>{heading}</h2>
          <p>{body}</p>
        </section>
      ))}
      <p className="case-back">
        <a className="u-link strong" href="/#work">← Back to selected work</a>
      </p>
    </main>
  );
}
