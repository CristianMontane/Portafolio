# Portafolio · Cristian Daniel Montañez

Sitio personal construido con [Vite](https://vite.dev/) + [React 18](https://react.dev/).
Bilingüe (ES/EN), con modo claro/oscuro y panel de tweaks editable en runtime.

## Requisitos

- Node.js 20 o superior
- npm 10 o superior

## Desarrollo

```bash
npm install
npm run dev
```

Vite abrirá el sitio en http://localhost:5173 con recarga en caliente (HMR).

## Build de producción

```bash
npm run build      # genera dist/
npm run preview    # sirve dist/ localmente para verificar
```

## Despliegue en Vercel

El repositorio está pensado para deploy automático:

1. Hacer push a la rama principal en GitHub.
2. En https://vercel.com/new, importar el repo.
3. Vercel detecta Vite automáticamente — no se requiere configuración manual.
4. Cada push redespliega.

## Estructura

```
portafolio/
├── index.html              # entry point del bundle
├── package.json
├── vite.config.js
├── public/                 # activos servidos tal cual (favicon, imágenes, CV)
│   ├── favicon.svg
│   └── assets/
│       ├── CV_Daniel_Montanez.pdf
│       └── img/
│           ├── retrato.jpg
│           └── projects/...
└── src/
    ├── main.jsx            # bootstrap de React
    ├── App.jsx             # orquestador (TopNav + secciones + tweaks)
    ├── Hero.jsx            # hero + glyphs ornamentales
    ├── Sections.jsx        # About, Timeline, Projects, Footer
    ├── TweaksPanel.jsx     # panel de tweaks reutilizable
    ├── data.js             # contenido bilingüe (ES/EN)
    └── styles.css
```

## Edición de contenido

- **Texto bilingüe:** `src/data.js` — bloques `es` y `en` con la misma forma.
- **Imágenes de proyectos:** `public/assets/img/projects/`. Los nombres se referencian
  desde `src/data.js` (campo `image` de cada proyecto).
- **Retrato:** `public/assets/img/retrato.jpg` (proporción 4:5).
- **CV:** reemplazar `public/assets/CV_Daniel_Montanez.pdf`.
- **Favicon:** `public/favicon.svg`.

## Formato

```bash
npm run format        # aplica Prettier
npm run format:check  # solo verifica
```
