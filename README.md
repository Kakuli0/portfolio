<div align="center">

# Ventanilla de soporte

### El portfolio jugable de Alonso Coronado Alcalde

[alonso-coronado-alcalde.netlify.app](https://alonso-coronado-alcalde.netlify.app/) · [CV en una página](https://alonso-coronado-alcalde.netlify.app/cv.html)

[🇪🇸 Español](#español) · [🇬🇧 English](#english)

</div>

---

## Español

Mi portfolio es un juego de pixel art: eres el técnico de la ventanilla de soporte de un ayuntamiento pequeño. Seis vecinos traen un problema y cada caso que resuelves deja en el tablón un informe con una parte de mi CV.

| Vecino | Minijuego | Parte del CV |
|---|---|---|
| La bibliotecaria | Abrir la torre, medir con el tester y cambiar la fuente | Técnico TIC en el Ayuntamiento de Belalcázar |
| El concejal | Probar el cable, crimpar un conector y enchufarlo al puerto correcto | Prácticas de sistemas y redes y ciclo de SMR |
| El alumno | Encontrar la línea con el fallo en el código de reservas | Web del IES Florencio Pintado y ciclo de DAW |
| La formadora de una teleco | Atender una llamada simulada que corrige la IA | Simulador de Incidencias y prácticas en PTV Telecom |
| El chaval gamer | Sincronizar la partida a tiempo | Between Us y ciclo de DAM |
| La tendera | Ordenar las pantallas de su app y generar un CV adaptado | Prácticas en Plenitas (Flutter) y TailorCV |

Al terminar aparece un papel con mis datos de contacto. La acreditación de la mesa tiene la ficha completa (foto, formación, cursos, habilidades e idiomas), y el botón **Escalar a Alonso** resuelve cualquier caso para quien no quiera jugar.

Para leerlo todo sin jugar está **cv.html**: el CV en una página con forma de página de manual, en español e inglés. Los enlaces antiguos a `/#cv` llevan ahí.

### Cómo está hecho

- **El juego** (`index.html` + `src/ventanilla/`) es JavaScript sin dependencias: la escena se dibuja en un `<canvas>` de 480×270 que se escala a la pantalla, y los papeles, el bocadillo y las pantallas de los minijuegos son HTML encima, para que el texto se pueda leer y enlazar.
- Una segunda capa de canvas dibuja la bandeja de herramientas y la herramienta en la mano siempre por encima de los papeles.
- Los vecinos son sprites de 32×44 dibujados a mano (`src/ventanilla/sprites.json`).
- Cada vecino es un objeto en `CASOS` con su parte de incidencia, su minijuego (`dibujar`, `usar`, `auto`) y su informe: añadir uno nuevo es añadir un objeto.
- El avance (casos resueltos) se guarda en el navegador.
- Está en español e inglés: el idioma se elige con el botón EN/ES y se comparte con el CV en una página. Los informes y la acreditación se montan con los datos de `src/data/perfil.js`.
- Al entrar sale una bienvenida con dos opciones: jugar o ir directo al CV. La primera vez, el primer caso se juega con un tutorial guiado que señala cada zona y cada botón y espera a que el jugador haga cada paso; desde «Cómo se juega» se puede repetir o ver solo el recorrido por la interfaz.
- En el móvil se juega en horizontal, con la barra compacta; en vertical se avisa de girarlo, con un acceso directo al CV.
- `public/og.png` es la imagen que sale al compartir el enlace.
- Contador de visitas con GoatCounter (sin cookies), con eventos: si eligen jugar o ver el CV, qué casos resuelven, si completan la partida y si abren el PDF.
- **El CV en una página** (`cv.html` + `src/App.jsx`, `src/cv/`) usa React; sus datos están en `src/data/perfil.js`.
- Fuentes Departure Mono y Jersey 10 servidas desde el propio proyecto (`@fontsource`).

### Estructura

```text
index.html              # el juego
cv.html                 # el CV en una página
src/
├── ventanilla/
│   ├── main.js         # escena, vecinos, minijuegos y tablón
│   ├── ventanilla.css
│   └── sprites.json    # personajes en pixel art
├── App.jsx             # cabecera e idioma del CV
├── cv/ModoRapido.jsx   # CV con forma de página de manual
└── data/
    ├── perfil.js       # datos del CV (ES/EN)
    └── textos.js       # textos de la interfaz (ES/EN)
```

### Ejecutar

```bash
npm install
npm run dev      # desarrollo
npm run build    # compilación para producción (genera index.html y cv.html)
npm run lint
```

Se despliega en Netlify.

---

## English

My portfolio is a pixel-art game: you are the technician at a small town hall's support desk. Six neighbours bring a problem, and every case you solve pins a report with part of my CV to the board. Prefer reading? **cv.html** has the whole CV on one page in Spanish and English.

The game is dependency-free JavaScript drawing on a scaled 480×270 canvas, with HTML papers and minigame screens on top. The one-page CV is built with React and Vite. Both the game and the CV are available in Spanish and English.

---

<div align="center">

[GitHub](https://github.com/Kakuli0) · [LinkedIn](https://www.linkedin.com/in/alonso-coronado-alcalde/)

</div>
