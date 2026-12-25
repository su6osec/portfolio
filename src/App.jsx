import { useCallback, useEffect, useRef, useState } from 'react';
import About from './components/About.jsx';
import BugBounty from './components/BugBounty.jsx';
import Certifications from './components/Certifications.jsx';
import Contact from './components/Contact.jsx';
import Cursor from './components/Cursor.jsx';
import Experience from './components/Experience.jsx';
import Footer from './components/Footer.jsx';
import Hero from './components/Hero.jsx';
import Nav from './components/Nav.jsx';
import Preloader from './components/Preloader.jsx';
import Projects from './components/Projects.jsx';
import ScrollProgress from './components/ScrollProgress.jsx';
import Skills from './components/Skills.jsx';
import Stats from './components/Stats.jsx';
import TickRuler from './components/TickRuler.jsx';

// React + Vite + Tailwind v4 migration of the approved static design
// (formerly index.html + public/styles.css + public/app.js). This replaces
// the previous unused React app under src/ — that code remains in git
// history (pre-migration commits) if ever needed.
export default function App() {
  const [toastMsg, setToastMsg] = useState('');
  const [toastShow, setToastShow] = useState(false);
  const toastTimer = useRef(null);

  const toast = useCallback((msg) => {
    setToastMsg(msg);
    setToastShow(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastShow(false), 2600);
  }, []);

  // Reveal-on-scroll for .reveal elements (ported from app.js).
  useEffect(() => {
    const obs = new IntersectionObserver(
      (es) => es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          obs.unobserve(e.target);
        }
      }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Preloader />
      <Cursor />
      <TickRuler />
      <Nav onToast={toast} />
      <main id="main">
        <Hero onToast={toast}>
          <Stats />
        </Hero>
        <About />
        <Experience />
        <Skills />
        <Projects />
        <BugBounty />
        <Certifications />
        <Contact onToast={toast} />
      </main>
      <Footer />
      <ScrollProgress />
      <div className={`toast font-mono uppercase${toastShow ? ' show' : ''}`} id="toast" role="status" aria-live="polite">
        {toastMsg}
      </div>
    </>
  );
}
