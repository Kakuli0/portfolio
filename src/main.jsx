// Punto de entrada principal de la aplicación React.
// Este fichero monta el componente raíz <Aplicacion /> dentro del div#root del HTML,
// envuelto en <StrictMode> para detectar problemas en desarrollo.

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Aplicacion from './Aplicacion.jsx'

// Monta la aplicación en el elemento con id "root" del index.html
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Aplicacion />
  </StrictMode>,
)
