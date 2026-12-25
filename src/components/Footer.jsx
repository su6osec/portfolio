// Flat purple field, huge DEEPANSHU. Spotlight layers kept in DOM
// (display:none in CSS) exactly as the approved static design.
export default function Footer() {
  return (
    <footer className="relative overflow-hidden">
      <div className="footer-spotlight" aria-hidden="true">
        <div className="spot-halo" />
        <div className="spot-beam spot-beam-left" />
        <div className="spot-beam spot-beam-right" />
        <div className="spot-beam spot-beam-main" />
        <div className="spot-core" />
        <div className="spot-source" />
        <div className="spot-floor" />
        <div className="spot-stars" />
        <div className="spot-grain" />
      </div>
      <div className="wrap foot-top flex flex-wrap justify-between gap-5 font-mono uppercase">
        <span>■ S/08 // Footer</span><span>su6osec // Bengaluru, IN</span><span>F/26</span>
      </div>
      <p className="foot-name whitespace-nowrap text-center uppercase select-none" aria-hidden="true">DEEPANSHU</p>
      <div className="wrap foot-wrap mx-auto w-full">
        <div className="foot flex flex-wrap justify-between font-mono uppercase">
          <p>© <span id="year">{new Date().getFullYear()}</span> Deepanshu Chauhan</p>
          <p>
            <a href="/Resume.pdf" target="_blank" rel="noopener">Resume ↗</a>
            {'  ·  '}
            <a href="#top">Back to top ↑</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
