import { FEATURED } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

export default function Projects() {
  return (
    <section className="section relative overflow-hidden" id="projects">
      <div className="wrap relative mx-auto w-full">
        <SectionHead title="Projects" meta="Selected work" />
        <div className="featured grid">
          {FEATURED.map((p) => (
            <a className="project-card reveal block min-w-0" href={p.href} target="_blank" rel="noopener" key={p.title}>
              <div className="pc-top flex items-center justify-between gap-[14px]">
                <span className="label-sm font-mono uppercase">{p.label}</span>
                <span className="arrow" aria-hidden="true">↗</span>
              </div>
              <h3 className="break-words">{p.title}</h3>
              <p>{p.desc}</p>
            </a>
          ))}
        </div>
        <p className="projects-more reveal">
          More on <a href="https://github.com/su6osec" target="_blank" rel="noopener">GitHub — github.com/su6osec ↗</a>
        </p>
      </div>
    </section>
  );
}
