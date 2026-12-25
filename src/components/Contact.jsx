import { EMAIL, SOCIALS } from '../data/content.js';
import CopyEmail from './CopyEmail.jsx';
import ScrambleText from './ScrambleText.jsx';

export default function Contact({ onToast }) {
  return (
    <section className="section contact relative overflow-hidden" id="contact">
      <p className="watermark" aria-hidden="true">su6osec</p>
      <div className="wrap relative mx-auto w-full">
        <p className="sec-code reveal flex items-center font-mono uppercase">■ S/07 // Contact</p>
        <h2 className="contact-h reveal" aria-label="Let’s talk.">
          <ScrambleText>Let’s talk</ScrambleText><span aria-hidden="true">.</span>
        </h2>
        <p className="lead reveal font-mono uppercase">Open to Cyber Threat Intelligence roles.</p>
        <div className="email-row reveal inline-flex max-w-full items-stretch">
          <a className="email-link inline-flex items-center font-mono" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <CopyEmail variant="icon" onToast={onToast} />
        </div>
        <ul className="socials reveal flex list-none flex-wrap gap-[9px]">
          {SOCIALS.map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener" className="inline-flex items-center font-mono uppercase">
                <ScrambleText>{label}</ScrambleText><span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
