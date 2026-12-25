import { EMAIL, META_COLS } from '../data/content.js';
import CopyEmail from './CopyEmail.jsx';
import ScrambleText from './ScrambleText.jsx';
import { Component, Suspense, lazy } from 'react';
const companionFallback=<div className="flex h-full w-full items-center justify-center font-mono text-[11px] uppercase tracking-widest opacity-70" aria-hidden="true">● waking companion…</div>;
class Hero3DBoundary extends Component{state={err:false};static getDerivedStateFromError(){return{err:true};}render(){return this.state.err?companionFallback:this.props.children;}}
const Hacker3D=lazy(()=>import('./Hacker3D.jsx'));

export default function Hero({ onToast, children }) {
  return (
    <section className="hero relative" id="top">
      <div className="wrap mx-auto w-full">
        <div className="hero-grid grid items-start">
          <div className="hero-intro reveal in">
            <p className="label flex items-center gap-[10px]"><span className="sq shrink-0" aria-hidden="true" />Open to CTI roles</p>
            <p className="lead font-mono uppercase">
              Cloud &amp; Infrastructure Engineer at LTM. Freelance security researcher focused on OSINT and responsible disclosure.
            </p>
            <div className="cta flex flex-wrap gap-[9px]">
              <a className="btn btn-primary inline-flex items-center" href="#projects" aria-label="View projects"><ScrambleText>View projects</ScrambleText></a>
              <a className="btn btn-ghost inline-flex items-center" href={`mailto:${EMAIL}`} aria-label="Get in touch"><ScrambleText>Get in touch</ScrambleText></a>
              <CopyEmail variant="button" onToast={onToast} />
            </div>
            <p className="hero-meta font-mono">
              Index <b>// 01 — Hero</b><br />
              Status <b>// Open to CTI roles</b><br />
              Base <b>// Bengaluru, IN</b>
            </p>
          </div>
          <div className="hero-media reveal in min-w-0">
            <div className="folio-row flex items-end justify-between gap-5">
              <p className="folio" aria-hidden="true">F<span>/</span>26</p>
              <p className="folio-sub text-right font-mono uppercase">CTI / 2026<br />Portfolio index<br />su6osec</p>
            </div>
            <figure className="portrait dev3d" id="dev3d">
              <div className="dev3d-stage overflow-hidden">
                <Hero3DBoundary><Suspense fallback={companionFallback}>
                  <Hacker3D />
                </Suspense></Hero3DBoundary>
              </div>
              <figcaption className="flex justify-between gap-4 font-mono uppercase">
                <span>■ Deepanshu Chauhan</span><span className="muted">// su6osec + Muse</span>
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="hero-title reveal in grid items-end">
          <h1>Cloud infrastructure.<br /><span className="muted-h">Security research.</span></h1>
          <p className="code text-right font-mono uppercase">
            Role <b>// Cloud &amp; Infrastructure</b><br />
            Research <b>// OSINT · Disclosure</b>
          </p>
        </div>
        <dl className="meta-cols reveal in grid">
          {META_COLS.map(([dt, dd]) => (
            <div key={dt}><dt className="font-mono uppercase">{dt}</dt><dd className="font-mono uppercase">{dd}</dd></div>
          ))}
        </dl>
        {children}
      </div>
    </section>
  );
}
