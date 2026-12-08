# Mingu Ji

Personal website and professional portfolio built with Astro, strict TypeScript, and custom CSS.

## Local development

Use the Node version in `.nvmrc`. Install dependencies with `npm ci`, then run `npm run dev` and open the local address printed in the terminal.

For a production preview, run `npm run check`, `npm run build`, then `npm run preview`. The build produces static files in `dist/`.

Edit the introduction and selected projects in `src/pages/index.astro`. Shared navigation and footer markup live in `src/layouts/BaseLayout.astro`. Typography, color, and spacing tokens live in `src/styles/global.css`.
