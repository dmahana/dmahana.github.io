# dmahana.github.io

Source for the personal portfolio site of Deepak Kumar Mahana, built with [Astro](https://astro.build).

Live site: <https://dmahana.github.io/>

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

## Deployment

`.github/workflows/ci.yml` type-checks, lints and builds every pull request. A push to `main`, including a merged
pull request, runs the same checks and then publishes `dist/` to GitHub Pages. A failed check stops the deployment.

This needs **Settings → Pages → Source** set to **GitHub Actions**.

To undo a change, revert its pull request and merge the revert. To go back to the old site, set the Pages source to
**Deploy from a branch** and choose `legacy-site` and `/ (root)`. Deployments from `main` will fail until the source
is set back to **GitHub Actions**.

## Folder layout

```text
.github/workflows/  Checks and deployment
public/             Files served as they are (favicon, link preview image, robots.txt)
src/assets/         Images processed by Astro
src/components/     Header, footer, theme toggle, page intro and labelled list
src/content/        About text, plus experience and expertise entries (one YAML file each)
src/content.config.ts  Schemas for the entries
src/layouts/        Base page layout
src/pages/          Pages (one route per file), the 404 page and the sitemap endpoint
src/scripts/        Theme script inlined before first paint
src/styles/         Global styles and design tokens
```

## Content security policy

Every built page carries a policy in a `<meta>` tag (`security.csp` in `astro.config.mjs`). A new external script,
image host or embed is blocked until the policy allows it, and an `is:inline` script needs its hash registered, as
in `BaseLayout.astro`. The policy is not applied by `npm run dev`, so check with `npm run build` and
`npm run preview`. GitHub Pages cannot send security headers, so header-only protections such as `frame-ancestors`
are not available.

## Editing content

- About text: `src/content/about.md` (the intro line is the `intro` field at the top).
- Home text: `src/pages/index.astro`.
- Link preview image: replace `public/og.png` with another 1200x630 PNG.

Each experience or expertise entry is one `.yaml` file (not `.yml`). The schemas in `src/content.config.ts` are strict, so a missing,
misspelt or unknown field fails the build. Quote any value that contains a colon followed by a space.

### Experience (`src/content/experience/`)

There is one file per employer, holding one or more roles. Employers are listed by their most recent role start,
and roles within an employer by start, both newest first. The order in the file does not matter.

| Field              | Value                                        |
| ------------------ | -------------------------------------------- |
| `organisation`     | Employer name                                |
| `roles`            | List with at least one role (fields below)   |
| `summary`          | Optional, one sentence                       |
| `responsibilities` | Optional list; leave it out if there is none |
| `technologies`     | Optional list; leave it out if there is none |

Each entry in `roles` has:

| Field      | Value                                          |
| ---------- | ---------------------------------------------- |
| `title`    | Job title                                      |
| `location` | Where the role was based                       |
| `start`    | Year and month as `YYYY-MM`, such as `2023-08` |
| `end`      | Optional `YYYY-MM`, not earlier than `start`   |

Leaving out `end` marks the role as current, and the period shows as "Nov 2025 – Present". Set `end` when the
role finishes.

### Expertise domains (`src/content/expertise/`)

| Field         | Value                                        |
| ------------- | -------------------------------------------- |
| `title`       | Domain heading                               |
| `order`       | Whole number; domains are listed low to high |
| `established` | Optional list, shown as "Established"        |
| `practical`   | Optional list, shown as "Practical experience" |
| `learning`    | Optional list, shown as "Currently learning" |

At least one of the three lists is required. Leave out a list instead of leaving it empty.
