# 🧑‍💻 Portfolio Personal — Alonso Coronado

Portfolio personal desarrollado con **React + Vite**, **Tailwind CSS** y **Framer Motion**. Diseño single-page inspirado en el estilo de Brittany Chiang: dark mode, animaciones suaves y foco en proyectos.

## 🚀 Tech Stack

| Tecnología | Uso |
|---|---|
| React 19 | UI framework |
| Vite 6 | Bundler y dev server |
| Tailwind CSS 3 | Estilos utilitarios |
| Framer Motion | Animaciones |
| Vercel | Deploy |

## 📁 Estructura del proyecto

```
src/
├── assets/         # Imágenes estáticas (foto de perfil)
├── components/     # Componentes de cada sección
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── ProjectCard.jsx
│   ├── Education.jsx
│   ├── Contact.jsx
│   └── Footer.jsx
├── data/
│   └── index.js    # Toda la info del CV centralizada aquí
├── App.jsx         # Página principal (single page)
├── main.jsx        # Entry point
└── index.css       # Estilos globales + design tokens
```

## 🛠️ Instalación y uso

```bash
# Clonar el repositorio
git clone https://github.com/Kakuli0/portfolio.git
cd portfolio

# Instalar dependencias
npm install

# Arrancar servidor de desarrollo
npm run dev

# Build de producción
npm run build
```

## ✏️ Personalización

Toda la información del portfolio (datos personales, proyectos, skills, formación) está centralizada en **`src/data/index.js`**. Solo necesitas editar ese archivo para actualizar el contenido sin tocar ningún componente.

## 🌐 Deploy

El proyecto está configurado para desplegarse en **Vercel**. Solo conecta el repositorio de GitHub y Vercel detectará automáticamente la configuración de Vite.

## 📝 Versión

**v0.5** — Estructura base. Próximas versiones incluirán más proyectos y mejoras de diseño.

---

Diseñado y desarrollado por **Alonso Coronado** © 2026
