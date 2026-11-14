# Mahin Raza — DevOps & Cloud Engineer Portfolio

Personal DevOps, Cloud & Site Reliability Engineering portfolio built with **Astro 5 + Tailwind CSS + TypeScript** and configured for zero-database static deployment on **Cloudflare Pages** at [`https://portfolio.mahinraza.online`](https://portfolio.mahinraza.online).

Designed as a cohesive companion to [`https://blog.mahinraza.online`](https://blog.mahinraza.online).

---

## Key Features

- **Unified Brand & Theme System:** Shares the Slate + Teal engineering aesthetic, typography (`Plus Jakarta Sans`, `Inter`, `JetBrains Mono`), and zero-FOUC Dark/Light theme toggle with `blog.mahinraza.online`.
- **Interactive DevOps Hero Terminal:** Browser-based shell (`mahin@cloud-node:~/portfolio`) supporting both one-click preset chips and typed commands (`whoami`, `skills`, `projects`, `blogs`, `contact`, `theme`, `help`, `clear`).
- **Command Palette (`/` or `⌘K` / `Ctrl+K`):** Instant keyboard navigation across sections, projects, blog articles, theme switching, and one-click email copy.
- **Filterable Tech Stack & Projects Catalog (`/projects/`):** Client-side category tabs and keyword search across Cloud, Kubernetes, Observability, IaC, CI/CD, and Linux tools.
- **Automatic Blog Sync (`blog.mahinraza.online`):** Pre-renders recent articles at build time (from local sibling `../blog.mahinraza.online/dist/search-index.json` or remote `/search-index.json`, with offline fallback) and progressively refreshes the latest 3 dispatches in the browser whenever new blogs go live.
- **Full SEO & Structured Data:** Canonical URLs, OpenGraph & Twitter cards, `ProfilePage` + `Person` JSON-LD schema, `/sitemap-index.xml`, `robots.txt`, and Cloudflare Pages `_headers` & `_redirects`.

---

## Customizing Content

All profile details, social links, skills, projects, and fallback blog entries live in a single strongly typed file:

- [`src/data/portfolio.ts`](./src/data/portfolio.ts)

Edit `PORTFOLIO_CONFIG` in `src/data/portfolio.ts` to update your bio, availability status, email, social handles, or add new projects.

---

## Project Structure

```text
.
├── .github/workflows/
│   └── ci.yml                       # Automated Astro build verification on push/PR
├── public/
│   ├── favicon.svg                  # Brand terminal icon (>_ )
│   ├── og-default.png               # 1280x720 OpenGraph preview card
│   ├── robots.txt                   # Crawler rules + sitemap pointer
│   ├── _headers                     # Cloudflare Pages security & cache headers
│   └── _redirects                   # Convenience redirects (/blog, /github)
├── src/
│   ├── components/
│   │   ├── Header.astro             # Sticky top nav, theme toggle & command button
│   │   ├── Footer.astro             # Directory, featured projects & cross-site links
│   │   ├── InteractiveTerminal.astro# Interactive zsh hero shell
│   │   ├── CommandPalette.astro     # '/' and Cmd/Ctrl+K navigation modal
│   │   ├── ProjectCard.astro        # Project & architecture blueprint card
│   │   └── BlogCard.astro           # External dispatch card for blog.mahinraza.online
│   ├── data/
│   │   └── portfolio.ts             # Single source of truth for all portfolio content
│   ├── layouts/
│   │   └── BaseLayout.astro         # HTML head, SEO, JSON-LD & theme init
│   ├── lib/
│   │   └── blogs.ts                 # Build-time blog loader with offline fallback
│   ├── pages/
│   │   ├── index.astro              # Main portfolio experience
│   │   ├── projects/index.astro     # Full searchable & filterable projects page
│   │   └── 404.astro                # Custom 404 page
│   └── styles/
│       └── global.css               # Typography, dot-grid backdrop & scrollbars
├── astro.config.mjs                 # Static output & sitemap configuration
└── wrangler.jsonc                   # Cloudflare Pages configuration
```

---

## Local Development

Requires **Node.js 20+**:

```bash
# Install dependencies
npm install

# Start local dev server at http://localhost:4321
npm run dev

# Build production static site into ./dist
npm run build

# Preview production build locally
npm run preview
```

---

## Deploying to Cloudflare Pages

1. Sign in to the [Cloudflare Dashboard](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
2. Select the `Mahin556/portfolio.mahinraza.online` GitHub repository.
3. Configure build settings:
   - **Production branch:** `main` (or `master`)
   - **Framework preset:** `Astro`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable:** `NODE_VERSION` = `20`
4. Click **Save and Deploy**.
5. Under **Custom domains** → **Set up a custom domain**, attach **`portfolio.mahinraza.online`**.
