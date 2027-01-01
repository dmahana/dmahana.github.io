# dmahana.github.io

Source for the personal portfolio site of Deepak Kumar Mahana, built with [Astro](https://astro.build).

The live site is still served from the `legacy-site` branch until cutover.

## Prerequisites

- Node 24

## Local commands

| Command           | Purpose                               |
| ----------------- | ------------------------------------- |
| `npm ci`          | Install the locked dependencies       |
| `npm run dev`     | Start the development server          |
| `npm run check`   | Type-check the project                |
| `npm run lint`    | Lint the project                      |
| `npm run build`   | Build the static site into `dist/`    |
| `npm run preview` | Serve the built site locally          |

## Folder layout

```text
.github/workflows/  CI checks
public/             Files served as they are (favicon)
src/assets/         Images processed by Astro
src/components/     Header, footer and theme toggle
src/layouts/        Base page layout
src/pages/          Pages (one route per file)
src/styles/         Global styles and design tokens
```
