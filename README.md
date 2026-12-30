# Pratham Kishor

[Visit my portfolio](https://prathamkishor1.github.io/)

An interactive portfolio built with Three.js and browser APIs. Drag the objects around the photo, browse projects by category, or switch themes. The scene pauses when offscreen and respects reduced motion. Browsers without WebGL see a still rendering.

## Local preview

Run `python -m http.server 8000` in the repository and visit http://localhost:8000/. No build or API keys are required.

## Updating the site

- Edit the project list in `app.js` and add corresponding screenshots to `assets/`.
- Edit the introduction and education in `index.html`.
- The 3D geometry, lighting and pointer controls are in `scene.js`. The static fallback is `assets/shapes.png`.
- GitHub Pages serves the root of the main branch.

Three.js and the fonts are bundled with their licenses in `lib/`.
