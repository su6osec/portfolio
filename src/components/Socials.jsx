import { SOCIALS } from '../data/content.js';

// Icon-only socials (design: no text labels). Real brand marks as inline SVG,
// currentColor so hover/focus can turn them vermilion. 44px targets.
const PATHS = {
  LinkedIn:
    'M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z',
  GitHub:
    'M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-6 0-1.2.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.2 0 0 1-.3 3.4 1.2a11.5 11.5 0 0 1 6 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.6.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.1 0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3z',
  Medium:
    'M13.54 12a6.8 6.8 0 0 1-6.77 6.82A6.8 6.8 0 0 1 0 12a6.8 6.8 0 0 1 6.77-6.82A6.8 6.8 0 0 1 13.54 12zM13.56 5.24c3.02 0 5.46 3.04 5.46 6.76s-2.44 6.76-5.46 6.76S8.1 15.72 8.1 12s2.44-6.76 5.46-6.76zM21.95 5.37c1.03 0 1.86 2.97 1.86 6.63s-.83 6.63-1.86 6.63-1.86-2.97-1.86-6.63.83-6.63 1.86-6.63z',
};

function TryHackMeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
      <path
        d="M12 1.8 21 4.6v7.2c0 5-3.8 8.4-9 10.4C6.8 20.2 3 16.8 3 11.8V4.6L12 1.8z"
        fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"
      />
      <path d="M9 7v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M9 7l7 2.6L9 12.2z" fill="currentColor" />
    </svg>
  );
}

export default function Socials({ className = '' }) {
  return (
    <ul className={`socials ${className}`}>
      {SOCIALS.map(([label, href]) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener" aria-label={`${label} — su6osec`}>
            {label === 'TryHackMe' ? (
              <TryHackMeIcon />
            ) : (
              <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" focusable="false">
                <path d={PATHS[label]} fill="currentColor" />
              </svg>
            )}
          </a>
        </li>
      ))}
    </ul>
  );
}
