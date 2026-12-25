import { EXPERIENCE } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

export default function Experience() {
  return (
    <section className="section relative overflow-hidden" id="experience">
      <div className="wrap relative mx-auto w-full">
        <SectionHead code="S/02 // Experience" title="Experience" meta="Work // Education" />
        <div className="rows">
          {EXPERIENCE.map((job) => (
            <article className="row reveal grid" key={job.title}>
              <div className="row-date font-mono uppercase">{job.date}</div>
              <div className="row-main">
                <h3>{job.title}</h3>
                <p className="row-org font-mono uppercase">{job.org}</p>
                {job.ticks.length > 0 && (
                  <ul className="ticks list-none">
                    {job.ticks.map((t) => <li key={t} className="relative">{t}</li>)}
                  </ul>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
