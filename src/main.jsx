/**
 * @author Alonso Coronado Alcalde
 * Punto de entrada del CV en una página (cv.html): fuentes, estilos y montaje de React.
 */

import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/departure-mono';
import '@fontsource/jersey-10';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
