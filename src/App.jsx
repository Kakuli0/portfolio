/**
 * @author Alonso Coronado Alcalde
 * CV en una página. El juego (la Ventanilla de soporte) está en index.html;
 * esta página es para quien quiere leerlo todo sin jugar, en español o en inglés.
 */

import { useEffect, useState } from 'react';
import { textos as todosLosTextos } from './data/textos';
import { persona, tr } from './data/perfil';
import ModoRapido from './cv/ModoRapido';

/** Idioma de la visita anterior o, si no hay, el del navegador. */
function idiomaInicial() {
  try {
    const guardado = localStorage.getItem('idioma');
    if (guardado === 'es' || guardado === 'en') return guardado;
  } catch {
    // Sin localStorage se decide por el navegador
  }
  return navigator.language?.toLowerCase().startsWith('es') ? 'es' : 'en';
}

export default function App() {
  const [idioma, setIdioma] = useState(idiomaInicial);
  const textos = todosLosTextos[idioma];

  useEffect(() => {
    document.documentElement.lang = idioma;
    document.title = `${persona.nombre} | CV`;
  }, [idioma]);

  const cambiarIdioma = () => {
    const nuevo = idioma === 'es' ? 'en' : 'es';
    setIdioma(nuevo);
    try {
      localStorage.setItem('idioma', nuevo);
    } catch {
      // Si no se puede guardar, vale para esta visita
    }
  };

  return (
    <div className="app">
      <header className="barra">
        <a className="barra-nombre" href="./">
          <span className="arroba">@</span> <span className="nombre-largo">{persona.nombre}</span>
          <span className="nombre-corto">Alonso</span>
        </a>
        <nav className="barra-acciones">
          <a className="boton boton-principal" href="./" data-goatcounter-click="cv/volver-al-juego">
            {textos.volverJuego}
          </a>
          <a className="boton solo-ancho" href={tr(persona.urlCv, idioma)} target="_blank" rel="noreferrer" data-goatcounter-click="cv/pdf-cabecera">
            {textos.descargarCv}
          </a>
          <button className="boton" onClick={cambiarIdioma} aria-label={textos.cambiarIdioma}>
            {textos.codigoIdioma}
          </button>
        </nav>
      </header>

      <main>
        <ModoRapido idioma={idioma} textos={textos} />
      </main>
    </div>
  );
}
