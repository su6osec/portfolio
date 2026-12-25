import { useEffect, useRef, useState } from 'react';

// Fast % counter, skippable, reduced-motion safe. CSS failsafe in
// index.css hides it even if JS stalls.
export default function Preloader() {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(
    () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const raf = useRef(null);

  useEffect(() => {
    if (done) return;
    const finish = () => setDone(true);
    const start = performance.now();
    const DUR = 720;
    const step = (now) => {
      const p = Math.min(1, (now - start) / DUR);
      setCount(Math.round(p * 100));
      if (p < 1) raf.current = requestAnimationFrame(step);
      else setTimeout(finish, 90);
    };
    raf.current = requestAnimationFrame(step);
    const skip = () => { cancelAnimationFrame(raf.current); finish(); };
    addEventListener('keydown', skip);
    const failsafe = setTimeout(finish, 1600);
    return () => {
      cancelAnimationFrame(raf.current);
      removeEventListener('keydown', skip);
      clearTimeout(failsafe);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (done) return null;
  return (
    <div id="preloader" aria-hidden="true" className="flex flex-col justify-between" onClick={() => setDone(true)}>
      <div className="pre-top flex justify-between"><span>■ Deepanshu Chauhan</span><span>su6osec // Portfolio</span></div>
      <div>
        <div className="pre-count"><span id="preCount">{count}</span><sup>%</sup></div>
        <div className="pre-bar"><i id="preBar" style={{ width: count + '%' }} /></div>
      </div>
      <div className="pre-bottom flex justify-between"><span>F/26 — Index loading</span><span>Click / key to skip</span></div>
    </div>
  );
}
