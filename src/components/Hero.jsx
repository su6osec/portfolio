import { EMAIL } from '../data/content.js';
import CopyEmail from './CopyEmail.jsx';

export default function Hero({ onToast, children }) {
  return (
    <section className="hero relative" id="top">
      <div className="wrap mx-auto w-full">
        <div className="hero-grid grid items-start">
          <div className="hero-intro reveal in">
            <p className="label flex items-center gap-[10px]">
              <span className="sq shrink-0" aria-hidden="true" />
              Open to application security, cloud security &amp; security engineering roles
            </p>
            <h1 className="hero-name">Deepanshu Chauhan</h1>
            <p className="hero-title-line">Application &amp; Cloud Security Engineer</p>
            <p className="hero-sub">
              Cloud &amp; Infrastructure Engineer at LTM, Bengaluru. I build security
              tools and hunt vulnerabilities in web applications and AWS.
            </p>
            <div className="cta flex flex-wrap gap-[9px]">
              <a className="btn btn-primary inline-flex items-center" href="#projects">View projects</a>
              <a className="btn btn-ghost inline-flex items-center" href="/Resume.pdf" target="_blank" rel="noopener">Resume ↗</a>
              <a className="btn btn-ghost inline-flex items-center" href={`mailto:${EMAIL}`}>Get in touch</a>
              <CopyEmail variant="button" onToast={onToast} />
            </div>
          </div>
          <figure className="portrait reveal in min-w-0">
            <div className="portrait-stage overflow-hidden">
              <img src="/profile.jpg" alt="Portrait of Deepanshu Chauhan" width="1138" height="1083" />
            </div>
            <figcaption className="flex justify-between gap-4 font-mono uppercase">
              <span>Deepanshu Chauhan</span><span className="muted">Bengaluru, India</span>
            </figcaption>
          </figure>
        </div>
        {children}
      </div>
    </section>
  );
}
