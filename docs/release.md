# Release guide

## Set up Vercel

1. Import the GitHub repository into Vercel. If a Vercel project already exists, verify its settings there.
2. Use the repository root, the Vite framework preset, and Node.js 22.x. The build command is `npm run build` and the output directory is `dist`.
3. Set `main` as the production branch. Git integration builds feature branches as previews and deploys `main` to production by default. Importing a new project can deploy the production branch immediately. [Vercel Git deployment guide](https://vercel.com/docs/git)

[`vercel.json`](../vercel.json) enables clean URLs for the localized HTML output. A direct visit to `/id/projects/bloom-app` serves the generated route HTML. An unknown path uses the generated `404.html`. [Vercel clean URLs](https://vercel.com/docs/project-configuration/vercel-json#cleanurls) · [Vercel custom 404 pages](https://vercel.com/docs/routing/custom-404-pages)

## Set the public site URL

- To launch on the assigned `vercel.app` domain, enable access to system environment variables in the project settings. The build uses `VERCEL_PROJECT_PRODUCTION_URL` when `VITE_SITE_URL` is unset. That fallback also points to production when Vercel builds a preview. [Vercel system environment variables](https://vercel.com/docs/environment-variables/system-environment-variables#vercel_project_production_url)
- To use a specific custom domain, attach it to the project and set `VITE_SITE_URL` to the preferred HTTPS origin in the Production and Preview environments. Use the same production origin for both builds.

The build uses this origin for canonical URLs, language alternate links, and `sitemap.xml`. If neither variable is available, the pages still build with localized titles and descriptions. The absolute URL metadata and sitemap require the origin. Changing it requires a new deployment because the URLs are written during the build. [Vercel environment variables](https://vercel.com/docs/environment-variables)

## Verify the release

Run the [local verification commands](../README.md#verification) before opening the release PR. Review the GitHub Actions result and run the checks below on the Vercel preview before merging. After merge, confirm the production deployment uses the new `main` commit and repeat the checks on the public domain.

- Open `/`, `/ja`, and `/id` directly. Refresh `/ja/projects/bloom-app` and `/id/contact` to confirm that localized deep links work after a reload.
- Switch languages from a project section link and check that the matching section opens. Use the keyboard and a phone-width viewport at least once. Download the English PDF from a contact page and open it.
- View the HTML source of a localized page. Check its `lang`, title, and description. The canonical URL should include the production domain and the localized path. The `hreflang` links should cover English, Japanese, Indonesian, and `x-default`.
- Open `/sitemap.xml` and confirm it lists all 18 public URLs on the production domain. Check that `/robots.txt` points to the same sitemap.
- Open an unknown path such as `/id/missing-page`. Check for an HTTP `404` response in the browser's Network panel, `noindex` in the HTML source, and a recovery link to `/id` once the page renders.
- On production, open the homepage in a signed-out window to confirm that visitors can access it.

Record the preview link in the PR and the production URL and deployed commit after release.

## Recover a failed deployment

If the new deployment fails to build, check its build log and submit the fix through a PR. If a deployed change breaks the public site and a known-good production deployment exists, select **Instant Rollback** in Vercel and verify the public domain again. Rollback restores the older build, including its build-time URL settings. When the fix is ready, promote the corrected deployment to restore automatic production domain assignment. If there is no prior production deployment, fix the issue and redeploy from `main` after review. [Vercel rollback guide](https://vercel.com/docs/instant-rollback)
