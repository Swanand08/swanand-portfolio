# Local review report

Windows, Node 24.16, Next.js 16.5.3 webpack production build, local Chrome through Playwright, SQLite test database. No production writes.

- Dependency install, production build, TypeScript, Oxlint and git diff checks passed. npm audit --omit=dev reported zero known vulnerabilities at check time.
- Final Playwright run passed 3 of 3 in 13 seconds with one worker. The suite requested the 25 sitemap routes, verified both seeded PDF signatures, exercised recruiter filtering, saved theme, gallery keyboard navigation, and checked widths 320, 390, 768, 1024 and 1440 on five representative pages. Homepage axe WCAG 2 A/AA and 2.1 A/AA checks found no violations. This is not a full WCAG 2.2 audit.
- Owner and contact tests exercised denied writes and exports, invalid password, validation, honeypot, duplicates, throttling, storage and inbox removal, login/logout, draft access, type and approval gates, publication, media removal and PDF upload through the actual editor. Separately used the mobile menu and contact form, opened the stored message in the private inbox and deleted it. Unconfigured server hid the form and returned HTTP 503 on POST.
- Visual review covered desktop and mobile home in both themes, recruiter, football, ECG and both one-page downloads. Fixed a font import, SQLite runtime loading, an inbox timestamp omission and an accessible-name mismatch during QA.
- Lighthouse 13.9.1 local Chrome, simulated mobile and desktop presets on the production-mode homepage before the final interior styling pass. Single runs, no hosting latency or real-user data.

| Preset | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking |
|---|---|---|---|---|---|---|---|
|Mobile|95|100|96|69|0.9 s|0|260 ms|
|Desktop|100|100|96|69|0.2 s|0|10 ms|

Preview intentionally blocks crawling. Chrome reported a blocked script eval under CSP. Browser flows passed without enabling unsafe-eval in production. INP requires field measurement. Check hosted URLs, cache behavior, GitHub rate-limit fallback, TLS, RLS, quota handling, restore and rollback on staging. No hosted scores or cloud persistence claims. No external demo links were added.

## Reproduce

Use npm ci, npm run owner and npm run build. In an isolated local checkout set SITE_URL=http://localhost:3100, TEST_DB=1 and LOCAL_DB=1 with no DATABASE_URL. Run npm start -- -H localhost -p 3100. In a second terminal set TEST_OWNER privately to the generated local password and run npm test, npm run check and npm run lint. Chrome must be installed. The write tests mutate a disposable database. Allow ten minutes between runs for rate windows or start a fresh disposable checkout. Never point them at an active database. Check the unconfigured fallback with LOCAL_DB=0 and no database URL.


## Preview verification

The separate [Vercel review deployment](https://swanand-portfolio-v2-review-lnz3930uy-swanand08.vercel.app) built from commit d1b2ddb and reached READY as a preview. The first attempt with --target preview was classified as production by Vercel on the empty review project. It was canceled while building and its status was verified as CANCELED. The second deployment is a preview. Anonymous access redirects to Vercel SSO with noindex. Authenticated requests returned 200 for home, contact, recruiter, ECG, admin, portrait and both résumé files. Contact shows the direct email fallback and admin reports unavailable until a dedicated staging database and owner secrets are configured.

The existing main-branch project uses Vite with Node 24 and repository root. Its documented domain redirects to https://swanand06-portfolio.vercel.app/ which returned 200. No production project or domain changes were made. Confirm desired canonical URL before promotion. The preview uses the original documented domain for canonical metadata.

## Approved media and hosted staging

Commit 180f6e7 restored the two owner-supplied PDFs without changing their bytes or download names. Verified the original files and both downloaded files by hash. All 39 media responses matched their corresponding WebP files. Three Playwright suites passed in 15.9 seconds, including separate photo and certificate viewers and widths 320–1440. The software and hardware CV originals contain a phone number and historical wording. Publication was explicitly authorized.

The [new staging deployment](https://swanand-portfolio-v2-review-4y7abxn3i-swanand08.vercel.app) supersedes the original preview. Staging uses a dedicated free Supabase database in Mumbai with a restricted login and certificate verification. All three tables have RLS enabled. Checked anonymous SELECT and ordinary authenticated INSERT are denied. Hosted tests verified a stored message in the owner export, then removed it. A hosted draft image returned 404 before approval and 200 after publication. Deletion cleared its content and binary. A signed-out export returned 403. All test records containing content were removed. Public access to the preview still redirects to Vercel sign-in.

## Production verification

Published after owner approval. Confirmed the new active deployment and 307 redirect on the existing domains. Checked every one of the 27 sitemap routes and all 39 photo, certificate and logo responses on the canonical URL. No failures. The two live downloads matched the owner uploads byte for byte and both original filenames were preserved. Verified the production robots file permits public routes and excludes admin and API paths. A mobile Chrome test followed the redirect, opened Contact via the menu, submitted a test message, authenticated at /admin, found the message, deleted it and signed out. Production RLS and role grants were checked independently. No live user records were modified.

Three mobile Lighthouse 13.9.1 runs against the live homepage scored 71, 91 and 79 for performance, 100 for accessibility, 96 for best practices and 100 for SEO. LCP measured 2.2, 2.2 and 1.1 seconds respectively. CLS stayed at 0. Total blocking time varied from 330 to 1,610 ms. The 90+ performance target was inconsistent in the simulated mobile tests. Field INP and a real-world percentile remain unmeasured.
