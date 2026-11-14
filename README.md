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

All profile details, social links, engineering domains, skills, projects, delivery pipeline stages, and fallback blog entries live in a single strongly typed file:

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
│   │   ├── Footer.astro             # Directory, domains & cross-site links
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

---

 I have created your DevOps & Cloud Engineering portfolio site in portfolio.mahinraza.online and updated all portfolio links
  and cross-origin blog sync headers in blog.mahinraza.online.

  ### 1. Portfolio Site Created (portfolio.mahinraza.online)

  Built with Astro 5 + Tailwind CSS + TypeScript for zero-database static deployment on Cloudflare Pages, matching the Slate &
  Teal aesthetic, typography, and dark/light theme system of your blog:

  • Single Configuration File: portfolio.mahinraza.online/src/data/portfolio.ts — centralized config for your profile,
  availability, social endpoints, engineering domains, tech stack, projects, delivery workflow, and fallback blog entries.
  • Main Portfolio Experience: portfolio.mahinraza.online/src/pages/index.astro
      • Split Hero + Interactive Shell: portfolio.mahinraza.online/src/components/InteractiveTerminal.astro (mahin@cloud-
      node:~/portfolio) with one-click presets and typed commands (whoami, skills, projects, blogs, contact, theme, help, clear).
      • Core Engineering Domains (#about): Cloud & IaC, Kubernetes & Containers, Observability & SRE, and CI/CD & Linux
      Automation.
      • Filterable Tech Stack Matrix (#stack): Interactive category tabs across AWS, GCP, Kubernetes, Terraform, Prometheus,
      OpenTelemetry, Helm, Argo CD, Linux, Go, Python, and Bash.
      • Featured Projects & Dedicated Catalog (/projects/): portfolio.mahinraza.online/src/components/ProjectCard.astro and
      portfolio.mahinraza.online/src/pages/projects/index.astro with live keyword search and category filtering.
      • Delivery Pipeline & SRE Tenets (#architecture): 4-stage GitOps/SLO workflow and engineering principles.
      • Automatic Blog Integration (#writing): portfolio.mahinraza.online/src/lib/blogs.ts + client-side refresh from
      https://blog.mahinraza.online/search-index.json so newly published blog posts appear automatically.
      • Command Palette (/ or ⌘K / Ctrl+K): portfolio.mahinraza.online/src/components/CommandPalette.astro for quick navigation,
      project/blog search, theme switching, and copying your email.
  • SEO, Social & Deployment Config:
      • portfolio.mahinraza.online/src/layouts/BaseLayout.astro, portfolio.mahinraza.online/src/components/Header.astro,
      portfolio.mahinraza.online/src/components/Footer.astro, and portfolio.mahinraza.online/src/pages/404.astro
      • Custom 1280x720 OpenGraph card at portfolio.mahinraza.online/public/og-default.png,
      portfolio.mahinraza.online/public/favicon.svg, portfolio.mahinraza.online/public/_headers,
      portfolio.mahinraza.online/public/_redirects, portfolio.mahinraza.online/wrangler.jsonc,
      portfolio.mahinraza.online/.github/workflows/ci.yml, and portfolio.mahinraza.online/README.md.

  ──────
  ### 2. Blog Updates (blog.mahinraza.online)

  Updated all portfolio references from mahinraza.online to https://portfolio.mahinraza.online and enabled cross-origin feed
  fetching:

  • blog.mahinraza.online/src/lib/site.ts:9-12 — updated portfolioUrl to https://portfolio.mahinraza.online.
  • blog.mahinraza.online/Authors.json:5-7 — updated websiteUrl to https://portfolio.mahinraza.online.
  • blog.mahinraza.online/src/components/Header.astro:83-93 — enabled the Portfolio ↗ link on desktop (md:) and updated the
  mobile menu link label to portfolio.mahinraza.online ↗.
  • blog.mahinraza.online/src/components/Footer.astro:29-37 — updated the brand bar link to portfolio.mahinraza.online and added
  Portfolio ↗ under // Directory.
  • blog.mahinraza.online/src/pages/index.astro:137-145 — updated the whoami.yaml hero card link to portfolio.mahinraza.online.
  • [slug].astro file:///D:/mahinraza.online/blog.mahinraza.online/src/pages/posts/[slug].astro#L251-L269 — added a Portfolio ↗
  button in the Author Bio card at the bottom of every blog post.
  • blog.mahinraza.online/public/_headers:13-21 — added Access-Control-Allow-Origin: * on /search-index.json and /rss.xml so
  portfolio.mahinraza.online can fetch live blog updates directly.