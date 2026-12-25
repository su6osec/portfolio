import { SKILLS } from '../data/content.js';
import SectionHead from './SectionHead.jsx';

export default function Skills() {
  return (
    <section className="section relative overflow-hidden" id="skills">
      <div className="wrap relative mx-auto w-full">
        <SectionHead code="S/03 // Skills" title="Skills" meta="Index // 06 groups" />
        <div className="skill-rows" id="skillGrid">
          {SKILLS.map(([title, items], i) => (
            <div className="skill-row grid items-start" key={title}>
              <div>
                <span className="skill-code block font-mono uppercase">K/0{i + 1}</span>
                <h3>{title}</h3>
              </div>
              <div className="tags flex flex-wrap gap-2">
                {items.map((item) => (
                  <span className="tag inline-flex items-center gap-2 rounded-full font-mono uppercase" key={item}>{item}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
