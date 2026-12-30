import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';
import { inject } from '@vercel/analytics';

// Privacy-friendly, cookieless analytics. No-ops outside Vercel;
// requires Analytics enabled in the Vercel project dashboard.
inject();

// /boot.js (blocking script in index.html head) marks JS as available
// before first paint. The site is dark only — there is no theme state.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
