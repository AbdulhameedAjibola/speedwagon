# Architecture Decision Records (ADR) — Speedwagon Labs

## ADR-01: Vue 3 + Vite + Build-Time Static Prerendering over SPA-Only or Heavy SSR

- **Status**: Accepted
- **Context**: The Speedwagon Labs website deploys to **GitHub Pages** (static file hosting) while requiring strong organic SEO, social sharing metadata, and zero hard-refresh 404 errors on deep routes (`/capabilities`, `/labs`, `/studio`, `/contact`).
- **Decision**: Build with Vue 3 (`<script setup lang="ts">`), Vue Router 4, Tailwind CSS v4, and a lightweight build-time prerenderer (`scripts/prerender.mjs`) powered by Vue's official `vue/server-renderer`.
- **Consequences**:
  - Every public route emits a standalone `index.html` (`dist/index.html`, `dist/<route>/index.html`, `dist/404.html`) with complete semantic HTML, unique `<title>`, `<meta name="description">`, Open Graph/Twitter tags, canonical URL, and Schema.org `JSON-LD`.
  - Zero third-party prerender framework lock-in and fast builds suitable for GitHub Actions.
  - Supports both GitHub Pages project subpaths (`/<repo>/`) and custom domains (`/`) via `VITE_BASE_PATH` and `VITE_SITE_URL`.

## ADR-02: Print-First Light Mode with WCAG-Calibrated Cyan Accent & Transparent SVG Mark

- **Status**: Accepted
- **Context**: The provided brand assets are `.jpg` files on a `#000000` background with an electric cyan (`#00C8FF`) accent. Pure `#00C8FF` achieves `10.9:1` contrast on dark `#090A0C`, but only `~2.0:1` on warm paper `#F5F4EF` (failing WCAG 2.2 AA).
- **Decision**:
  - Default to Print-First Light Mode (`#F5F4EF` canvas) with full Dark Mode (`#090A0C` canvas) toggled via `[data-theme="dark"]` and persisted in `localStorage` with an inline no-flash boot script in `index.html`.
  - Calibrate `--accent-primary` to `#007699` (`5.1:1` WCAG AA) in Light Mode while preserving `#00C8FF` (`10.9:1` WCAG AAA) for Dark Mode, dark ink plates, and brand mark highlights.
  - Render the 8-spoke wheel mark as a crisp inline SVG (`BrandWheelIcon.vue`) on transparent light/dark headers while showcasing the original `speedwagon-logo-full.jpg` inside dark editorial specimen plates and as `public/og-image.jpg`.

## ADR-03: Dual-Mode Static Contact Form Strategy

- **Status**: Accepted
- **Context**: GitHub Pages serves static files without a backend server.
- **Decision**: Implement pure TypeScript schema validation (`src/lib/contactForm.ts`) and support two submission modes on `/contact`:
  1. **Webhook mode**: When `VITE_CONTACT_ENDPOINT` is configured, submit JSON via `fetch` with explicit `submitting`, `success`, and `error` states.
  2. **Zero-config fallback**: When unset, construct a pre-formatted `mailto:speedwagonsupport@gmail.com` link and offer a one-click "Copy project brief" fallback so inquiries always work immediately on GitHub Pages.
