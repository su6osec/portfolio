import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.jsx';

// Theme is set before first paint by /theme.js (blocking script in
// index.html head); React only reads/toggles documentElement.dataset.theme.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
