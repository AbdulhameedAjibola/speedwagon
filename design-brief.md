# Design Brief — Speedwagon Labs

## 1. Brand & Positioning

**Speedwagon Labs** is a software engineering agency and proprietary software product studio. Its dual mandate is grounded in eight formal corporate objects:

1. Custom software engineering, architecture, deployment, licensing, and maintenance.
2. Proprietary SaaS and digital platform creation, operation, and commercialisation.
3. IT consultancy, API design, database engineering, and systems integration.
4. Dedicated engineering teams, international freelance delivery, and technical support.
5. Applied technical R&D, intellectual property creation, and product commercialisation.
6. Web platforms, cloud infrastructure, CI/CD pipelines, and platform operations.
7. Strategic technical partnerships with startups, companies, and institutions.
8. Security-first delivery, licensing compliance, and lawful cross-jurisdictional operations.

The **Labs** division houses three internal SaaS product slots:
- **`LAB-01` — Levo** (*In Development*): *"A way for you to track your day to day nutrition, without giving up your loved local meals."*
- **`LAB-02` — Property Management** (*In Development*): Unit/lease ledger, tenant operations, maintenance workflows, and rent reporting.
- **`LAB-03` — Expense Tracking Software** (*Planned*): Expense capture, categorization, approval rules, and exportable ledgers.

---

## 2. Live Swiss-Editorial Studio Audit

| Reference | Visual & Structural Pattern Adopted | What We Deliberately Avoid |
| :--- | :--- | :--- |
| **AREA 17** | Editorial folio numbering, hairline horizontal rules, calm typographic hierarchy | Over-long narrative essays above the fold |
| **Pentagram** | Asymmetric 12-column editorial spreads, disciplined negative space, print pacing | Portfolio grid reliance on photography |
| **Work & Co** | Direct, unpretentious engineering copy; clear practice taxonomy | Full-bleed video backgrounds |
| **Linear** | Precision technical metadata (`tabular-nums`), sharp structural contrast | Neon glow accents and dark-only glassmorphism |
| **Bielke & Yang** | Warm archival paper ground (`#F5F4EF`) paired with stark ink typography | Low-contrast muted body copy |
| **Studio Dumbar** | Swiss mathematical grid exposure and registration marks (`+`) | Experimental motion that hinders readability |
| **Obys** | Live grid overlay toggle and high-contrast display serif + grotesk pairing | Heavy scroll-jacking or WebGL preloader curtains |

---

## 3. Visual & Typographic System

- **Aesthetic**: Print-first Swiss Style (International Typographic Style) + Editorial Publication Design.
- **Typography**:
  - **Display Serif**: `Instrument Serif` (400, 400 italic) for editorial contrast and pull emphasis.
  - **Primary Grotesk**: `IBM Plex Sans` (400, 500, 600, 700) for structural headlines, body copy, and UI controls.
  - **Technical Mono**: `IBM Plex Mono` (400, 500, `tabular-nums`) for `01–08` indices, folio labels, and technical specs.
- **Color Calibration (WCAG 2.2 AA)**:
  - Light Mode (default): Warm archival paper `#F5F4EF`, white plates `#FFFFFF`, ink `#0D0E10` (`>16:1`), deep cyan-teal `#007699` (`5.1:1` on paper).
  - Dark Mode: Obsidian logo ground `#090A0C`, dark plate `#111317`, off-white ink `#F4F3EE` (`>17:1`), electric brand cyan `#00C8FF` (`10.9:1`).
- **Brand Mark**: Original `.jpg` lockup displayed cleanly on dark ink plates and Open Graph previews; pixel-faithful inline SVG `BrandWheelIcon` used on transparent light/dark headers and as `favicon.svg`.

---

## 4. Voice, Copy & Terminology Rules

- **Sentence case** across headings, navigation, buttons, and form labels (uppercase reserved strictly for mono folio micro-labels).
- **Concrete nouns and active verbs**: State deliverables, technical domains, and workflows directly.
- **Zero banned AI fluff**: No *seamless, elevate, unlock, supercharge, empower, revolutionize, leverage, cutting-edge, bespoke, robust*.
- **Zero fabricated proof**: No invented client logos, fake testimonials, or unverified metrics.
- **Consistent domain terms**: Use *Capabilities* (not *Solutions* or *Offerings*), *Labs* (for proprietary SaaS products), *Studio* (for company/mandate), and *Project brief* (for contact inquiries).

---

## 5. Per-Route SEO Architecture

| Route | Primary Intent | Target Topic | Schema.org JSON-LD |
| :--- | :--- | :--- | :--- |
| `/` | Brand & commercial | Software engineering agency & proprietary SaaS studio | `Organization` + `WebSite` |
| `/capabilities` | Commercial | Custom software engineering, API integration, dedicated teams | `Service` + `ItemList` |
| `/labs` | Product discovery | Proprietary SaaS products (Levo, Property Management, Expense Tracking) | `CollectionPage` + `SoftwareApplication` |
| `/studio` | Navigational / trust | Engineering principles, delivery lifecycle, corporate mandate | `AboutPage` + `Organization` |
| `/contact` | Transactional | Project brief submission and technical partnership inquiry | `ContactPage` |
| `/404` | Error recovery | Not found (`noindex, nofollow`) | None |
