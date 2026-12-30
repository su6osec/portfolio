import { EMAIL, SOCIALS } from '../data/content.js';
import CopyEmail from './CopyEmail.jsx';

export default function Contact({ onToast }) {
  return (
    <section className="section contact relative overflow-hidden" id="contact">
      <div className="wrap relative mx-auto w-full">
        <h2 className="contact-h reveal">Let’s talk<span aria-hidden="true">.</span></h2>
        <p className="lead reveal">
          Open to application security, cloud security and security engineering roles.
        </p>
        <div className="email-row reveal inline-flex max-w-full items-stretch">
          <a className="email-link inline-flex items-center font-mono" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <CopyEmail variant="icon" onToast={onToast} />
        </div>
        <ul className="socials reveal flex list-none flex-wrap gap-[9px]">
          {SOCIALS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener" className="inline-flex items-center font-mono uppercase">
                {label}<span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
