import { useEffect, useRef } from 'react';

// Scroll progress bar. (The floating back-to-top button was removed;
// the footer's "Back to top" link is the one way back up.)
export default function ScrollProgress() {
  const progressRef = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const p = h.scrollTop / (h.scrollHeight - h.clientHeight || 1);
      if (progressRef.current) progressRef.current.style.width = p * 100 + '%';
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return <div className="progress" id="progress" ref={progressRef} aria-hidden="true" />;
}
