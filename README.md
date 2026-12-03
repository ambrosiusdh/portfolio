# Portfolio

Personal software engineering portfolio built with Vue 3, TypeScript, and Vite. It presents my backend and frontend engineering experience and project case studies in English, Japanese, and Indonesian.

## Local development

Use Node.js 22.13 or later in the 22.x line and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To inspect the production build locally, run `npm run build` followed by `npm run preview`.

## Public pages

| Page          | English               | Japanese                 | Indonesian               |
| ------------- | --------------------- | ------------------------ | ------------------------ |
| Home          | `/`                   | `/ja`                    | `/id`                    |
| Projects      | `/projects`           | `/ja/projects`           | `/id/projects`           |
| Bloom App     | `/projects/bloom-app` | `/ja/projects/bloom-app` | `/id/projects/bloom-app` |
| Portfolio     | `/projects/portfolio` | `/ja/projects/portfolio` | `/id/projects/portfolio` |
| Contact       | `/contact`            | `/ja/contact`            | `/id/contact`            |
| Design system | `/design-system`      | `/ja/design-system`      | `/id/design-system`      |

## Design system

Open `/design-system` in the running app to review the color palette, responsive typography, spacing scale, and component examples. Semantic CSS custom properties live in `src/assets/_tokens.scss`. The components in `src/components/common` consume those properties and accept content through slots. Use `BaseButton` for actions, ordinary links for navigation, `BaseCard` to group related content, and `BaseTag` for short labels.

## Updating content

- Update the homepage profile, skill groups, and work history in [`src/data/portfolio.ts`](src/data/portfolio.ts). Update visible copy in all three [translation catalogs](src/i18n/messages).
- Add project slugs, technologies, and links in [`src/data/projects.ts`](src/data/projects.ts). Add each project's title, summary, and case study to the catalogs. The route and SEO entries are generated from the project list.
- Update professional profiles in [`src/data/contact.ts`](src/data/contact.ts). To update the download, replace the [English résumé PDF](src/assets/ambrosius-david-haryono-resume.pdf) shared by all three contact pages.

## Routing and SEO

The language is part of the URL, so a translated link can be shared or refreshed. Vue Router uses the same components for all three languages. Language links preserve the current page, query, and section when an equivalent page exists.

[`scripts/seo-build.ts`](scripts/seo-build.ts) writes an HTML entry for each public URL with its title, description, and sharing metadata already in the HTML. Vue renders the page content in the browser and updates metadata after navigation. When adding a public page, update both the [router](src/router/index.ts) and the shared [SEO page list](src/seo.ts).

## Verification

Production builds default to `https://ambrosiusdh.vercel.app`. To enable the sitemap and canonical URL checks locally, set `VITE_SITE_URL` to that same URL before running Playwright. In Bash, run `export VITE_SITE_URL=https://ambrosiusdh.vercel.app`. In PowerShell, run `$env:VITE_SITE_URL = 'https://ambrosiusdh.vercel.app'`. GitHub Actions tests the default build against this URL.

```sh
npm run format:check
npm run lint
npm run typecheck
npm run test:unit
npm run build
npx playwright install chromium
npm run test:e2e
```

Vitest checks shared components, translations, and project route resolution. Playwright uses Vite Preview for the production build and starts Vite in development mode for the language-switching test. The suite checks all public pages at 320 and 1440 pixels and writes results to `test-results/e2e`.

On Linux, add `--with-deps` when installing Chromium if system libraries are missing.

## Deployment

See the [release guide](docs/release.md) for Vercel setup, preview and production checks, and rollback.
