import { useEffect, useRef } from 'react';

// Custom cursor: circle + brackets. Native cursor stays visible.
export default function Cursor() {
  const ref = useRef(null);

  useEffect(() => {
    const cur = ref.current;
    if (!cur) return;
    if (!matchMedia('(pointer: fine)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      cur.remove();
      return;
    }
    let x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, raf;
    const move = (e) => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); };
    const leave = () => cur.classList.remove('on');
    const over = (e) => cur.classList.toggle('hot', !!e.target.closest('a,button,select,input,.tag'));
    addEventListener('pointermove', move, { passive: true });
    document.addEventListener('mouseleave', leave);
    document.addEventListener('mouseover', over);
    const loop = () => {
      x += (tx - x) * 0.22;
      y += (ty - y) * 0.22;
      cur.style.transform = `translate(${x}px,${y}px)`;
      raf = requestAnimationFrame(loop);
    };
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('pointermove', move);
      document.removeEventListener('mouseleave', leave);
      document.removeEventListener('mouseover', over);
    };
  }, []);

  return <div className="cursor" id="cursor" ref={ref} aria-hidden="true"><i /></div>;
}
