import { useCallback, useEffect, useRef, useState } from 'react';
import Nav from './components/Nav.jsx';
import Socials from './components/Socials.jsx';
import CommandPalette from './components/CommandPalette.jsx';
import CaseStudy from './components/CaseStudy.jsx';
import {
  ARTEFACTS, CASE_STUDIES, CERTS, EMAIL, EXPERIENCE, FACTS, FEATURED, PROOF, SKILLS, WRITING,
} from './data/content.js';

// Human-editorial portfolio, dark only: ink-dark ground, warm off-white
// type, one vermilion signature. Serif display, asymmetric index layout,
// hairlines, underlined links. No cards, pills, gradients or libraries.

// Top 5 certifications in design order; the remaining six behind a toggle.
const TOP_CERTS = [
  'Certified AppSec Pentester (CAPen)',
  'Certified Cloud Security Practitioner – AWS (CCSP-AWS)',
  'Google Cybersecurity Professional Certificate',
  'Cybersecurity in the Cloud Specialization',
  'Claude Certified Architect – Professional (Generative AI)',
];
const CERT_META = {
  'Certified AppSec Pentester (CAPen)': 'The SecOps Group · 2026',
  'Certified Cloud Security Practitioner – AWS (CCSP-AWS)': 'The SecOps Group · 2026',
  'Google Cybersecurity Professional Certificate': 'Google · Coursera · 2025',
  'Cybersecurity in the Cloud Specialization': 'Univ. of Minnesota · Coursera · 2026',
  'Claude Certified Architect – Professional (Generative AI)': 'Anthropic · Jul 2026 – Jul 2027',
};
const CERT_DISPLAY = {
  'Certified Cloud Security Practitioner – AWS (CCSP-AWS)': 'Certified Cloud Security Practitioner – AWS',
  'Claude Certified Architect – Professional (Generative AI)': 'Claude Certified Architect – Professional',
};
const INDENTS = [0, 180, 60, 180];

function RuleLabel({ children }) {
  return (
    <div className="rule-label reveal">
      <p className="label">{children}</p>
    </div>
  );
}

function Stroke({ className = '' }) {
  return (
    <svg className={`stroke ${className}`} viewBox="0 0 664 28" preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d="M4 18 C 200 4, 440 26, 660 10" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

// Terminal artefact: real output from the project's own README example
// run, set in mono on the surface tone. Decorative to assistive tech as
// a unit — the caption and row description carry the meaning.
function Artefact({ data }) {
  return (
    <figure className="artefact" role="img" aria-label={`${data.head}. ${data.caption}`}>
      <div className="artefact-head" aria-hidden="true">
        <span>{data.head}</span>
        <span className="dots">●●●</span>
      </div>
      <pre aria-hidden="true">
        {data.lines.map((line, i) => (
          <span key={i}>
            {line.map(([text, cls], j) => (
              <span key={j} className={cls}>{text}</span>
            ))}
            {'\n'}
          </span>
        ))}
      </pre>
      <figcaption>{data.caption}</figcaption>
    </figure>
  );
}

// Live Bengaluru clock — updates each minute, Asia/Kolkata regardless
// of where the visitor is.
function useKolkataTime() {
  const [time, setTime] = useState('');
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export default function App() {
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const kolkataTime = useKolkataTime();
  const toastTimer = useRef(null);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2600);
  }, []);

  // Scroll reveal: fade + translateY(12px), 500ms, 60ms stagger, once only.
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return undefined;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e, i) => {
          if (e.isIntersecting) {
            e.target.style.transitionDelay = `${Math.min(i, 5) * 60}ms`;
            e.target.classList.add('in');
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0, rootMargin: '9999px 0px -8% 0px' }
    );
    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, [showAllCerts]);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      toast('Email copied');
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, [toast]);

  // ⌘K / Ctrl+K opens the command palette from anywhere.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const caseSlug = window.location.pathname.match(/^\/work\/([a-z-]+)\/?$/)?.[1];
  const study = caseSlug ? CASE_STUDIES[caseSlug] : null;

  const topCerts = TOP_CERTS.map((n) => CERTS.find((c) => c[0] === n)).filter(Boolean);
  const restCerts = CERTS.filter((c) => !TOP_CERTS.includes(c[0]));
  const certList = showAllCerts ? [...topCerts, ...restCerts] : topCerts;

  if (study) {
    return (
      <>
        <a className="skip" href="#main">Skip to content</a>
        <Nav onOpenPalette={() => setPaletteOpen(true)} />
        {paletteOpen && (
          <CommandPalette onClose={() => setPaletteOpen(false)} onCopyEmail={copyEmail} />
        )}
        <CaseStudy
          study={study}
          artefact={ARTEFACTS[study.title] ? <Artefact data={ARTEFACTS[study.title]} /> : null}
        />
        <footer className="wrap">
          <div className="foot">
            <p>© {new Date().getFullYear()} Deepanshu Chauhan</p>
            <p className="to-top"><a href="/">Home <span aria-hidden="true">↑</span></a></p>
          </div>
        </footer>
        <div className={`toast${toastShow ? ' show' : ''}`} role="status" aria-live="polite">
          {toastMsg}
        </div>
      </>
    );
  }

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav onOpenPalette={() => setPaletteOpen(true)} />
      {paletteOpen && (
        <CommandPalette onClose={() => setPaletteOpen(false)} onCopyEmail={copyEmail} />
      )}
      <main id="main">
        {/* ---------- Hero ---------- */}
        <section className="hero wrap" id="top" aria-label="Introduction">
          <div className="hero-grid">
            <div className="hero-text">
              <p className="label reveal in">Application &amp; Cloud Security Engineer</p>
              <h1 className="hero-name">
                <span className="name-a">Deepanshu</span>
                <span className="name-b"><em>Chauhan</em><Stroke /></span>
              </h1>
              <p className="hero-lede">
                By day I keep LTM&rsquo;s CMDB and Discovery data honest across Dev, QA and
                Production. By night I test web applications and AWS for the flaws
                authorisation checks miss — then I build the tools I needed while doing it.
              </p>
              <div className="hero-cta">
                <a className="u-link strong" href="#work">See the work <span aria-hidden="true">↓</span></a>
                <button type="button" className="u-link email-btn" onClick={copyEmail} aria-label={`Copy email address ${EMAIL}`}>
                  {EMAIL}
                </button>
              </div>
              <p className="live-line">
                <span className="live-dot" aria-hidden="true" />
                Bengaluru{kolkataTime ? ` — ${kolkataTime} IST` : ''} · Open to security roles
              </p>
            </div>
            <figure className="portrait">
              <div className="portrait-stage">
                <picture>
                  <source srcSet="/profile.webp" type="image/webp" />
                  <img
                    src="/profile.jpg"
                    alt="Portrait of Deepanshu Chauhan"
                    width="1138" height="1083"
                    fetchPriority="high"
                  />
                </picture>
                <span className="grain" aria-hidden="true" />
              </div>
              <figcaption>
                <span>Deepanshu Chauhan</span>
                <span className="muted">Bengaluru, India</span>
              </figcaption>
              <span className="vertical-label" aria-hidden="true">Bengaluru, India</span>
            </figure>
          </div>
          <div className="proof-strip reveal" aria-label="Proof, briefly">
            {PROOF.map(([value, label]) => (
              <p className="proof" key={label}>
                <b>{value}</b>
                <span>{label}</span>
              </p>
            ))}
          </div>
          <dl className="facts">
            {FACTS.map(([k, v]) => (
              <div className="fact reveal" key={k}>
                <dt className="label">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---------- Selected work ---------- */}
        <section className="section wrap" id="work" aria-labelledby="work-h">
          <RuleLabel>Selected work — an index, not a grid</RuleLabel>
          <h2 className="section-h reveal" id="work-h">
            Things I built because<br /><em>the manual way hurt.</em>
          </h2>
          <div className="work-index">
            {FEATURED.map((p, i) => {
              const slug = Object.values(CASE_STUDIES).find((c) => c.title === p.title)?.slug;
              return (
              <article
                key={p.title}
                className="work-row reveal"
                style={{ '--indent': `${INDENTS[i] ?? 0}px` }}
              >
                <span className="work-num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <span className="work-main">
                  <a
                    className="work-title"
                    href={slug ? `/work/${slug}` : p.href}
                    {...(slug ? {} : { target: '_blank', rel: 'noopener' })}
                    aria-label={slug ? `${p.title} case study` : `${p.title} on GitHub`}
                  >
                    {p.title}
                    <span className="work-arrow" aria-hidden="true">→</span>
                  </a>
                  <span className="work-desc">{p.desc}</span>
                  {ARTEFACTS[p.title] && <Artefact data={ARTEFACTS[p.title]} />}
                  <span className="work-links">
                    {slug && <a href={`/work/${slug}`}>Read the case study →</a>}
                    <a href={p.href} target="_blank" rel="noopener">{p.title} on GitHub ↗</a>
                  </span>
                </span>
                <span className="work-meta">{p.label}</span>
              </article>
              );
            })}
          </div>
          <p className="more-github reveal">
            <a href="https://github.com/su6osec" target="_blank" rel="noopener">
              More on GitHub — github.com/su6osec <span aria-hidden="true">↗</span>
            </a>
          </p>
        </section>

        {/* ---------- Experience ---------- */}
        <section className="section wrap" id="experience" aria-labelledby="exp-h">
          <RuleLabel>Experience</RuleLabel>
          <h2 className="visually-hidden" id="exp-h">Experience</h2>
          <div className="exp-list">
            {EXPERIENCE.map((job) => (
              <article className="exp-row reveal" key={job.title}>
                <p className="exp-date">{job.date}</p>
                <div className="exp-main">
                  <h3>{job.title}</h3>
                  <p className={`exp-org${job.org.startsWith('LTM') ? ' accent' : ''}`}>{job.org}</p>
                  {job.ticks.length > 0 && (
                    <ul className="ticks">
                      {job.ticks.map((t) => <li key={t}>{t}</li>)}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- Skills ---------- */}
        <section className="section wrap" id="skills" aria-labelledby="skills-h">
          <RuleLabel>Skills — in words, not chips</RuleLabel>
          <h2 className="visually-hidden" id="skills-h">Skills</h2>
          <div className="skills-grid">
            {SKILLS.map(([group, items]) => (
              <div className="skill reveal" key={group}>
                <h3><em>{group}</em></h3>
                <p>{items}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- Certifications ---------- */}
        <section className="section wrap" id="certifications" aria-labelledby="certs-h">
          <RuleLabel>Certifications</RuleLabel>
          <h2 className="visually-hidden" id="certs-h">Certifications</h2>
          <div className="cert-list" id="cert-list">
            {certList.map(([name, issuer, , date, url, linkLabel]) => (
              <article className="cert-row" key={name}>
                <h3>{CERT_DISPLAY[name] || name}</h3>
                <p className="cert-meta">
                  {CERT_META[name] || `${issuer} · ${date}`}
                  {url && (
                    <>
                      {' · '}
                      <a href={url} target="_blank" rel="noopener">
                        {linkLabel || 'Verify credential'} <span aria-hidden="true">↗</span>
                      </a>
                    </>
                  )}
                </p>
              </article>
            ))}
          </div>
          <button
            type="button"
            className="cert-toggle"
            aria-expanded={showAllCerts}
            aria-controls="cert-list"
            onClick={() => setShowAllCerts((v) => !v)}
          >
            {showAllCerts ? '— show fewer' : `+ six more, listed in full →`}
          </button>
        </section>

        {/* ---------- Bug bounty block ---------- */}
        <section className="bounty" id="bounty" aria-labelledby="bounty-h">
          <div className="wrap">
            <p className="label bounty-label">Bug bounty &amp; recognition</p>
            <h2 className="bounty-h reveal" id="bounty-h">
              Liquid Web and Zoho paid for findings I disclosed
              responsibly. ACT Fibernet sent a certificate.
            </h2>
            <p className="bounty-sub reveal">
              Amounts stay confidential. The method doesn&rsquo;t — it&rsquo;s public, above.
            </p>
          </div>
        </section>

        {/* ---------- Writing ---------- */}
        <section className="section wrap" id="writing" aria-labelledby="writing-h">
          <RuleLabel>Writing — notes from the hunt</RuleLabel>
          <h2 className="section-h reveal" id="writing-h">
            I write down <em>how it broke.</em>
          </h2>
          <div>
            {WRITING.map((w) => (
              <a
                key={w.title}
                className="write-row reveal"
                href={w.href}
                target="_blank"
                rel="noopener"
                aria-label={`${w.title} on ${w.source}`}
              >
                <span>
                  <span className="write-title">
                    {w.title}
                    <span className="write-arrow" aria-hidden="true">↗</span>
                  </span>
                  <span className="write-desc">{w.desc}</span>
                </span>
                <span className="write-meta">
                  <span className="src">{w.source}</span>
                  <br />
                  {w.meta}
                </span>
              </a>
            ))}
          </div>
          <p className="more-github reveal">
            <a href="https://medium.com/@su6osec" target="_blank" rel="noopener">
              More on Medium — medium.com/@su6osec <span aria-hidden="true">↗</span>
            </a>
          </p>
        </section>

        {/* ---------- About ---------- */}
        <section className="section wrap" id="about" aria-labelledby="about-h">
          <RuleLabel>About</RuleLabel>
          <h2 className="visually-hidden" id="about-h">About</h2>
          <div className="about-copy reveal">
            <p>
              <span className="dropcap" aria-hidden="true">I</span>
              <span className="visually-hidden">I </span>
              spend my days inside enterprise infrastructure — the unglamorous
              work of keeping configuration data true. It taught me where systems
              actually break: not at the firewall, but in the gaps between what
              the records say and what is really running.
            </p>
            <p className="muted">
              So at night I go looking in those gaps. Authorisation flows nobody
              re-tests. IAM policies nobody re-reads. When the manual work got
              repetitive, I automated it — that&rsquo;s where authdiff and
              iam-pathfinder came from.
            </p>
          </div>
        </section>

        {/* ---------- Now ---------- */}
        <section className="section wrap" id="now" aria-labelledby="now-h">
          <RuleLabel>Now — updated Dec 2026</RuleLabel>
          <h2 className="visually-hidden" id="now-h">Now</h2>
          <div className="now-grid reveal">
            <p><em>Hunting.</em> Web application and API authorisation flaws, responsibly disclosed.</p>
            <p><em>Building.</em> Security tools from the manual work that hurt — authdiff, iam-pathfinder, next one in progress.</p>
            <p><em>Open to.</em> Application security and cloud security roles, Bengaluru or remote.</p>
          </div>
        </section>

        {/* ---------- Contact ---------- */}
        <section className="section wrap contact" id="contact" aria-labelledby="contact-h">
          <div className="contact-grid">
            <div>
              <h2 className="contact-h reveal" id="contact-h"><em>Write to me.</em></h2>
              <Stroke className="contact-stroke" />
              <Socials className="reveal" />
            </div>
            <div className="contact-side reveal">
              <p>
                Open to application security, cloud security
                and security engineering roles. Bengaluru,
                or wherever the work is.
              </p>
              <p className="contact-email">
                <a className="u-link strong" href={`mailto:${EMAIL}?subject=${encodeURIComponent('Security role — Deepanshu Chauhan')}`}>{EMAIL}</a>
                <button type="button" className="copy-btn" onClick={copyEmail} aria-label="Copy email address">
                  copy
                </button>
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap">
        <div className="foot">
          <p>© {new Date().getFullYear()} Deepanshu Chauhan</p>
          <p className="to-top"><a href="#top">Back to top <span aria-hidden="true">↑</span></a></p>
        </div>
      </footer>

      <div className={`toast${toastShow ? ' show' : ''}`} role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
