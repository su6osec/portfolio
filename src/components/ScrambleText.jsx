import { useEffect, useRef, useState } from 'react';

const CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#■';

// Text scramble/decode on hover + focus of the host (a, button, h2).
// Accessible name lives on the parent (aria-label); this span is
// decorative while animating. Ported from public/app.js.
export default function ScrambleText({ children }) {
  const ref = useRef(null);
  const [text, setText] = useState(children);
  const orig = children;

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    const host = el.closest('a,button,h2') || el;
    let timer = null;
    const run = () => {
      if (timer) return;
      let frame = 0;
      const total = Math.max(8, orig.length);
      timer = setInterval(() => {
        frame++;
        setText(
          orig.split('').map((c, i) => {
            if (c === ' ' || c === '’') return c;
            return i < frame - 2 ? c : CH[Math.floor(Math.random() * CH.length)];
          }).join('')
        );
        if (frame > total + 2) {
          clearInterval(timer);
          timer = null;
          setText(orig);
        }
      }, 32);
    };
    host.addEventListener('mouseenter', run);
    host.addEventListener('focus', run);
    return () => {
      host.removeEventListener('mouseenter', run);
      host.removeEventListener('focus', run);
      if (timer) clearInterval(timer);
    };
  }, [orig]);

  return <span ref={ref} data-scramble>{text}</span>;
}
