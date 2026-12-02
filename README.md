# Portfolio

Personal software engineering portfolio built with Vue 3, TypeScript, and Vite.

## Local development

Use Node.js 22.13 or later in the 22.x line and npm.

```sh
npm ci
npm run dev
```

## Design system

Open `/design-system` in the running app to review the color palette, responsive typography, spacing scale, and component examples. Semantic CSS custom properties live in `src/assets/_tokens.scss`. The components in `src/components/common` consume those properties and accept content through slots. Use `BaseButton` for actions, ordinary links for navigation, `BaseCard` to group related content, and `BaseTag` for short labels.

## Languages

English uses unprefixed URLs. Japanese uses `/ja`, and Indonesian uses `/id`. The language links keep the current page, or take visitors to the translated home page from a page-not-found view. The URL preserves the language on refresh and when shared.

Add user-facing text to all three catalogs in `src/i18n/messages` and read it with Vue I18n in components. Add new pages under the shared locale route in `src/router/index.ts` so each language uses the same page component.

## Projects

The showcase is available at `/projects`, `/ja/projects`, and `/id/projects`. Add a project slug, technologies, and repository links to `src/data/projects.ts`, then add the corresponding title, summary, and case study to each message catalog. The router builds the localized detail URLs from the project slug.

## Contact and résumé

The contact pages link to the public profiles in `src/data/contact.ts` and serve the same English PDF. Replace `src/assets/ambrosius-david-haryono-resume.pdf` to update the downloadable résumé.

## Verification

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test:unit
npm run build
npx playwright install chromium
npm run test:e2e
```

Vitest checks shared components, translations for portfolio data, and project route resolution. Playwright starts Vite Preview to test the compiled app from `dist`. The browser suite checks user flows and direct visits to every public page in English, Japanese, and Indonesian at 320 and 1440 pixels. Playwright writes run results to `test-results/e2e`.

On Linux, add `--with-deps` when installing Chromium if system libraries are missing.

## Deployment

Import this repository into Vercel with the Vite preset and Node.js 22.x. The build writes a localized HTML entry for each public route and a `404.html` fallback to `dist`. Vercel serves the HTML entries at their clean URLs.

Set `VITE_SITE_URL` to the production site's full URL to generate canonical links, language alternates, and the sitemap. On Vercel, the build uses `VERCEL_PROJECT_PRODUCTION_URL` when `VITE_SITE_URL` is unset. Keep public routes listed in `src/seo.ts` so their HTML entries are emitted during the build.
