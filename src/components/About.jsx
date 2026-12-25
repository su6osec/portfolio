import { ABOUT_FACTS } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

export default function About() {
  return (
    <section className="section relative overflow-hidden" id="about">
      <p className="watermark" aria-hidden="true">Deepanshu</p>
      <div className="wrap two-col relative grid">
        <SectionHead code="S/01 // About" title="About" meta="Profile // 2026" />
        <div className="reveal">
          <p className="body-lg uppercase">Enterprise IT operations at LTM. Independent OSINT and vulnerability research.</p>
          <ul className="fact-rows list-none">
            {ABOUT_FACTS.map(([k, v]) => (
              <li key={k} className="flex justify-between gap-8">
                <span className="shrink-0 font-mono uppercase">{k}</span>
                <strong className="text-right font-normal uppercase">{v}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
