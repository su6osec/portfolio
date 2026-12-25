import { useRef, useState } from 'react';
import { EMAIL } from '../data/content.js';
import ScrambleText from './ScrambleText.jsx';

// variant="button": hero pill button. variant="icon": contact copy icon
// with copy→check morph animation + "Copied" tooltip (approved design).
export default function CopyEmail({ variant = 'button', onToast }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setCopied(false);
    requestAnimationFrame(() => setCopied(true));
    onToast?.('Email copied');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 1800);
  }

  if (variant === 'icon') {
    return (
      <button
        className={`copy-icon copy-email grid shrink-0 place-items-center${copied ? ' copied' : ''}`}
        data-copy={EMAIL}
        aria-label="Copy email address"
        title="Copy email"
        onClick={copy}
      >
        <svg className="icon-copy" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>
        <svg className="icon-check" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
        <span className="copy-tip" aria-hidden="true">Copied</span>
      </button>
    );
  }

  return (
    <button
      className={`btn btn-ghost copy-email inline-flex items-center${copied ? ' copied' : ''}`}
      data-copy={EMAIL}
      aria-label="Copy email address"
      onClick={copy}
    >
      <ScrambleText>Copy email</ScrambleText>
    </button>
  );
}
