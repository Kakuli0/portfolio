/**
 * @author Alonso Coronado Alcalde
 * CV en una sola página, con forma de página de manual (man).
 * Pensado para quien no quiere jugar a la Ventanilla: se lee de arriba abajo en un minuto.
 */

import {
  persona, objetivos, experiencia, proyectos, formacion, cursos, idiomas, otrosDatos, habilidades, tr,
} from '../data/perfil';

/** Sección de la página de manual: título en la columna izquierda y cuerpo sangrado. */
function Seccion({ titulo, children }) {
  return (
    <section className="man-seccion">
      <h2>{titulo}</h2>
      <div className="man-cuerpo">{children}</div>
    </section>
  );
}

/**
 * @author Alonso Coronado Alcalde
 * Página completa del modo rápido.
 * @param {{ idioma: 'es'|'en', textos: object }} props
 */
export default function ModoRapido({ idioma, textos }) {
  const t = (v) => tr(v, idioma);
  const s = textos.secciones;
  const cabecera = `${persona.usuario.toUpperCase()}(1)`;

  return (
    <article className="man">
      <header className="man-linea">
        <span>{cabecera}</span>
        <span className="tenue">{textos.manual}</span>
        <span>{cabecera}</span>
      </header>

      <Seccion titulo={s.nombre}>
        <h1>
          {persona.nombre} <span className="tenue">-</span> {t(persona.rol)}
        </h1>
      </Seccion>

      <Seccion titulo={s.sinopsis}>
        <p className="sinopsis">
          <strong>{persona.usuario}</strong>{' '}
          {objetivos.map((o) => (
            <span key={o.opcion}>[<span className="opcion">{o.opcion}</span>] </span>
          ))}
        </p>
        <p>{textos.opciones}</p>
        <dl className="man-opciones">
          {objetivos.map((o) => (
            <div key={o.opcion}>
              <dt className="opcion">{o.opcion}</dt>
              <dd>{t(o.texto)}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion titulo={s.descripcion}>
        {t(persona.presentacion).map((p) => (
          <p key={p}>{p}</p>
        ))}
      </Seccion>

      <Seccion titulo={s.experiencia}>
        {experiencia.map((e) => (
          <div className="entrada" key={e.empresa}>
            <h3>
              {t(e.puesto)}, {e.empresa}
            </h3>
            <p className="tenue">
              {t(e.periodo)}
              {e.lugar ? `. ${t(e.lugar)}` : ''}
            </p>
            <ul className="lista">
              {t(e.puntos).map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
      </Seccion>

      <Seccion titulo={s.proyectos}>
        {proyectos.map((p) => (
          <div className="entrada" key={p.id}>
            <h3>{t(p.titulo)}</h3>
            <p className="tenue">
              {t(p.contexto)}, {p.periodo}
            </p>
            <p>{t(p.resumen)}</p>
            <ul className="lista">
              {t(p.detalle).map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
            <p className="etiquetas">
              {p.tecnologias.map((tec) => (
                <span key={tec}>{tec}</span>
              ))}
            </p>
            {p.enlaces.length > 0 && (
              <p className="enlaces">
                {p.enlaces.map((e) => (
                  <a key={e.url} href={e.url} target="_blank" rel="noreferrer">
                    {textos.enlaces[e.tipo]}
                  </a>
                ))}
              </p>
            )}
          </div>
        ))}
      </Seccion>

      <Seccion titulo={s.habilidades}>
        <dl className="man-opciones">
          {habilidades.map((g) => (
            <div key={g.grupo}>
              <dt>{t(g.nombre)}</dt>
              <dd>{g.items.map((i) => t(i)).join(', ')}</dd>
            </div>
          ))}
        </dl>
      </Seccion>

      <Seccion titulo={s.formacion}>
        {formacion.map((f) => (
          <div className="entrada" key={f.periodo}>
            <h3>{t(f.titulo)}</h3>
            <p className="tenue">
              {f.periodo}. {f.centro}, {f.lugar}
            </p>
            {t(f.puntos).length > 0 && (
              <ul className="lista">
                {t(f.puntos).map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </Seccion>

      <Seccion titulo={s.cursos}>
        <ul className="lista">
          {cursos.map((c) => (
            <li key={c.año + c.centro}>
              {t(c.titulo)} <span className="tenue">({c.centro}, {c.horas}, {c.año})</span>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo={s.idiomas}>
        <ul className="lista">
          {idiomas.map((i) => (
            <li key={t(i.nombre)}>
              {t(i.nombre)}: {t(i.nivel)}
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo={s.otros}>
        <ul className="lista">
          {t(otrosDatos).map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo={s.contacto}>
        <dl className="man-opciones">
          <div>
            <dt>email</dt>
            <dd>
              <a href={`mailto:${persona.correo}`}>{persona.correo}</a>
            </dd>
          </div>
          <div>
            <dt>linkedin</dt>
            <dd>
              <a href={persona.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/alonso-coronado-alcalde
              </a>
            </dd>
          </div>
          <div>
            <dt>github</dt>
            <dd>
              <a href={persona.github} target="_blank" rel="noreferrer">
                github.com/Kakuli0
              </a>
            </dd>
          </div>
        </dl>
      </Seccion>

      <Seccion titulo={s.verTambien}>
        <p>
          <a href="./">juego(6)</a>, {textos.juegoEnlace};{' '}
          <a href={t(persona.urlCv)} target="_blank" rel="noreferrer" data-goatcounter-click="cv/pdf-pie">
            cv.pdf
          </a>
          .
        </p>
      </Seccion>

      <footer className="man-linea">
        <span>{persona.nombre}</span>
        <span className="tenue">{textos.actualizado}</span>
        <span>{cabecera}</span>
      </footer>
    </article>
  );
}
