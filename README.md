# Speedwagon Labs

Official multi-page website for **Speedwagon Labs**, a software development agency building custom web apps, mobile apps, APIs, and in-house SaaS products.

Built with **Vue 3**, **TypeScript**, **Vite**, **Vue Router**, **Tailwind CSS v4**, and build-time static prerendering via `vue/server-renderer` for zero-404 GitHub Pages hosting and full crawlable SEO.

## Routes

- `/` - Agency overview, animated constellation compass hero, services index, in-house products preview, and delivery process.
- `/services` - Detailed breakdown of all 5 core services with sticky navigation, deliverables, and engagement models.
- `/products` - In-house software products (**Levo**, **Property Management**, and **Expense Tracking Software**).
- `/about` - Engineering principles, 4-stage delivery process, and who we work with.
- `/contact` - Validated project inquiry form with optional webhook endpoint (`VITE_CONTACT_ENDPOINT`) and zero-config `mailto:` + copy-brief fallback.
- `/404` - Editorial not-found page with navigation recovery.

## Local Development

> On Windows PowerShell where script execution policies restrict `npm.ps1`, use `npm.cmd`.

```bash
npm install
npm run dev
```

### Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server |
| `npm run type-check` | Run strict TypeScript check (`vue-tsc`) |
| `npm run test` | Run Vitest unit tests |
| `npm run build` | Build client bundle, build SSR entry, and prerender static HTML for all routes |
| `npm run preview` | Preview the prerendered `dist/` output locally |

## Configuration

Copy `.env.example` to `.env.local` if you want to customize deployment variables locally:

- `VITE_BASE_PATH` — Base public path (`/` for custom domains, `/<repo-name>/` for GitHub Pages project sites).
- `VITE_SITE_URL` — Canonical origin for Open Graph, canonical links, `robots.txt`, `sitemap.xml`, and Schema.org JSON-LD.
- `VITE_CONTACT_ENDPOINT` — Optional JSON form endpoint (e.g., Formspree or custom API). Leave empty to use the built-in `mailto:` and copy-brief workflow.

## Deploying to GitHub Pages

This repository includes `.github/workflows/deploy.yml` configured for official GitHub Pages deployment:

1. Push the repository to GitHub with `main` as the default branch.
2. Go to **Settings -> Pages -> Build and deployment** and set **Source** to **GitHub Actions**.
3. (Optional) Add a repository variable `VITE_CONTACT_ENDPOINT` under **Settings -> Secrets and variables -> Actions -> Variables** if using a form webhook.
4. Every push to `main` automatically runs type-checking, unit tests, static prerendering (with `VITE_BASE_PATH` and `VITE_SITE_URL` derived from `actions/configure-pages`), and deploys `dist/` to GitHub Pages.
5. When connecting a custom domain later, add the domain in **Settings -> Pages**; the workflow automatically normalizes `VITE_BASE_PATH` to `/`.

## Updating Content & Products

All agency copy, services, and the three product entries (**Levo**, **Property Management**, **Expense Tracking Software**) live in typed modules under `src/data/`:

- `src/data/site.ts`
- `src/data/capabilities.ts`
- `src/data/products.ts`
- `src/data/studio.ts`
