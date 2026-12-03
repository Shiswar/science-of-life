# Science of Life

Animated, semi-interactive studies in sacred geometry, recursion and emergence.

```bash
npm install
npm run dev      # local dev server with hot reload
npm run build    # static site in dist/
```

## Stack and why

- **Vite + React 19**: React draws the catalogue, notes and controls; Vite gives instant reloads and a static build that GitHub Pages can host as-is (`base: './'`).
- **Plain Canvas 2D, no drawing library.** Each piece is one small file that draws straight to a `<canvas>`. The speed tricks that p5.js hides from you are written out here:
  - batch shapes into one `Path2D` and fill/stroke once, instead of one call per shape (sunflower, tree, Penrose);
  - simulate in typed arrays and blit one `ImageData` per frame (Game of Life, chaos game);
  - cap the canvas at 2× pixel density, and stop drawing while paused.
- **When to add a library later:** `regl` or `twgl` for shader pieces (WebGL, millions of points), `three` / `@react-three/fiber` for anything 3D (e.g. spinning Platonic solids).

## Adding a piece

Copy any file in `src/pieces/`, change it, and add it to `src/pieces/index.js`. A piece is:

```js
export default {
  id, title, group, blurb, tryThis: [],
  params: [{ key, label, type: 'range' | 'toggle' | 'select', ... , default }],
  actions: [{ id, label }],          // optional buttons
  create({ ctx, w, h, params, palette }) {
    return {
      draw({ ctx, t, dt, w, h, params, palette }) {},  // every frame
      resize(w, h) {}, pointer(e) {}, action(id) {},    // optional
    }
  },
}
```

## Hosting on GitHub Pages

Push to a repo's `main` branch, then in **Settings → Pages** set Source to **GitHub Actions**. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push. Each piece has its own link, e.g. `…/#penrose`.

`node scripts/single-file.mjs out.html` (after a build) bundles the whole app into one HTML file.
