import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './apps/sun-in-sky/SunInSkyApp.jsx';
import './index.css';
import { initializeStorage } from './shared/utils/localStorage.js';

initializeStorage();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
