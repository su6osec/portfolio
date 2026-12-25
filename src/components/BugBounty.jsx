import { ACHIEVEMENTS, BOUNTY } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

// Amounts are confidential — never rendered.
export default function BugBounty() {
  return (
    <section className="section relative overflow-hidden" id="bounty">
      <div className="wrap relative mx-auto w-full">
        <SectionHead code="S/05 // Bug Bounty" title="Bug Bounty" meta="Disclosure // CTF" />
        <div className="rows">
          {BOUNTY.map(([date, title, desc]) => (
            <article className="row reveal grid" key={title}>
              <div className="row-date font-mono uppercase">{date}</div>
              <div className="row-main">
                <h3>{title}</h3>
                <p className="row-desc">{desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="achievements reveal">
          <p className="label flex items-center gap-[10px] font-mono uppercase">
            <span className="sq shrink-0" aria-hidden="true" />CTF // Record
          </p>
          <ul className="fact-rows list-none">
            {ACHIEVEMENTS.map(([k, v]) => (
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
