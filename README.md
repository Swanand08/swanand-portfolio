# Swanand Nalawade • portfolio V2

[Live portfolio](https://swanand06-portfolio.vercel.app/) · [Owner dashboard](https://swanand06-portfolio.vercel.app/admin) · [Protected staging](https://swanand-portfolio-v2-review-4y7abxn3i-swanand08.vercel.app/)

Use the live dashboard for public content. Staging and local databases are separate. The production source is the main branch of [Swanand08/swanand-portfolio](https://github.com/Swanand08/swanand-portfolio). Vercel builds new commits with the Next.js preset, npm ci and npm run build. Push feature branches for previews and test before merging. Keep Vite-era code on historical commits only.

Next.js with TypeScript, server-rendered pages, Zod, local fonts and CSS motion. The overview is rendered on demand by the Pages Router without shipping the React runtime. A small native script handles navigation and theme selection. Interactive pages and backend routes use the App Router. The browser suite checks the overview script budget on production builds. The default public content lives in [lib/seed.ts](lib/seed.ts). Database records override it by ID. No browser has a database key. No account creation, email service, paid model, 3D engine or external photo host is required.

## Local setup

Use Node 24 and npm in a clean copy of this repository. On Windows use npm.cmd if PowerShell blocks npm.ps1.

```sh
npm ci
npm run owner
npm run dev -- -H localhost
```

Save the generated password in a password manager. The owner script exclusively creates .env.local and refuses to overwrite existing credentials. Open http://localhost:3000 and /admin. Use localhost consistently since the API checks the exact origin. Without configuration the seed site works with an email link. No form submission is simulated. SQLite lives in .data and must stay on persistent local disk. Avoid cloud sync of private runtime files.

Use a standalone checkout for development. Keep runtime data outside cloud-synced directories.

## Content workflow

- Pick a collection and an existing record or New item. IDs are global, permanent lowercase slugs. Lower order numbers appear first. Keep one profile, one skills record per technical track and one published PDF per track. Retain degree for the recruiter education line. The first published profile sets the headline, summary, identity and availability.
- Add a project with track, status, contribution, summary in Subtitle, explanation in Description, tools and an HTTPS source. Separate architecture stages with >. Use the exact status In development for planned diagrams. Mark one project in each discipline featured for the home page.
- For research, record publication state in Status and put a verified journal and DOI in Tools or journal / DOI. Use the URL for the paper. Never publish unpublished data. Add reflections only when ready.
- Gallery uses Title as alt text and Description as caption. Use a related page ID such as football, achievements or beyond-engineering, or a project slug. To display a document uncropped in the Certificates viewer, enter Certificate as its display type on a story page. For a project logo enter Logo and its project slug. The first profile photo becomes the portrait. Use a new ID for replacement photos. The share card is a static snapshot of the launch design and should be regenerated if the original portrait must be withdrawn.
- Save unpublished first. Review the draft from its collection, check visible details and permissions, tick approval and Published, then confirm. Saving a previously published entry as draft takes it offline immediately. To keep the old one visible, prepare a separate draft. Edits take effect on refresh. Deletion creates a tombstone so a seeded item stays removed. Keep backups. Concurrent edits are last-write-wins.
- Images must be JPEG, PNG or WebP up to 3.5 MB and 28 megapixels. Server decoding and WebP re-encoding remove metadata. Review and redact certificate text before upload. PDF uploads allow up to three pages, 4 MB input and a 4 MB total rendered request limit. Rasterization removes hidden text, scripts and metadata but sacrifices selectable text and embedded links. The two shipped downloads are exact originals, including their phone number, links, PDF metadata and historical research wording. They bypass the dashboard upload conversion. Use the website research entry for the current status.
- Messages remain in the private inbox until deleted. No email notifications. Contact limits are 5 attempts in ten minutes per client, including malformed requests. Sign-in allows 8. Repeat contact content is throttled. Localhost shares a single rate bucket. Sessions expire after an hour. Use unique secrets per environment. Rotate SESSION_KEY to invalidate all sessions.

## Operations

See [deployment and recovery](docs/OPERATIONS.md), [test report](docs/TEST_REPORT.md), [sources](docs/CONTENT_SOURCES.md), [project evidence](docs/PROJECT_INVENTORY.md), [media](docs/MEDIA.md) and [pending review](docs/PENDING_ASSETS.md).

