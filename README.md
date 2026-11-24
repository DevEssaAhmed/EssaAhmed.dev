# Essa Ahmed — Portfolio & Decision Systems Lab (`essaahmed.dev`)

[![Live Site](https://img.shields.io/badge/Live-essaahmed.dev-2563EB?style=flat-square)](https://essaahmed.dev)
[![CI](https://img.shields.io/github/actions/workflow/status/DevEssaAhmed/EssaAhmed.dev/ci.yml?branch=main&style=flat-square&label=CI)](https://github.com/DevEssaAhmed/EssaAhmed.dev/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%26%20Auth-3ECF8E?style=flat-square&logo=supabase&logoColor=white)](https://supabase.com/)

Personal engineering portfolio, interactive supply chain simulation lab, and headless editorial CMS for **Essa Ahmed** — Industrial & Systems Engineer specializing in **Workflow Automation**, **Supply Chain S&OP**, and **Decision Analytics**.

![Essa Ahmed Portfolio Homepage](docs/screenshots/portfolio-homepage.png)

---

## Core Highlights

- **S&OP Safety Stock & Reorder Simulator (`/lab`)** — Real-time stochastic inventory workbench (`SS = z · √(L·σd² + d̄²·σL²)`) featuring industry scenario presets, baseline pinning, normal lead-time demand distributions, service-level trade-off curves, and production-ready code export in **Python**, **SQL**, and **Power BI DAX**.
- **Architectural Blueprint UI & Motion** — Custom dual-palette Stitch token system (*Warm Porcelain & Ink* light mode + *Obsidian* dark mode) with zero-flicker theme initialization, interactive 3-stage Hero System Diagram, 3D interactive persona, and `LazyMotion` spring micro-interactions.
- **Global Command Palette (`⌘K` / `Ctrl+K`)** — Instant keyboard-driven navigation, live search across published articles and case studies (`/api/search`), theme switching, and one-click contact actions.
- **Case Studies & Syndicated Writing (`/projects`, `/articles`)** — Rich project breakdowns with video/gallery switchers and server-rendered GFM Markdown, alongside on-site articles and syndicated external posts (Medium, dev.to, Substack, Hashnode, freeCodeCamp) organized by categories, tags, series, and RSS (`/rss.xml`).
- **Engineering Diary & Interactive Travel Atlas (`/diary`, `/travel`)** — Year-filtered field notes with cursor pagination and an interactive Leaflet map with country/year filters and 9:16 story reels.
- **Protected Admin CMS (`/admin`)** — Full content operations workspace backed by Supabase Auth, BlockNote rich-text/Markdown editors with autosave, content health diagnostics, SSRF-hardened external URL metadata import (`/api/articles/import`), and on-demand ISR cache invalidation (`/api/revalidate`).
- **SEO, Performance & Security Hardening** — Next.js App Router ISR (`revalidate = 120`), `unstable_cache` + `React.cache` shell deduplication, dynamic OpenGraph card generation (`/api/og`), Schema.org JSON-LD (`WebSite`, `Person`, `ProfilePage`, `BlogPosting`, `CreativeWork`), dynamic `sitemap.xml` / `robots.txt`, strict Content Security Policy (CSP) headers, and Row-Level Security (RLS) across Supabase tables and storage buckets.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Runtime** | Next.js 16 (App Router, ISR, Route Handlers), React 19, TypeScript 5.9 |
| **Styling & UI** | Tailwind CSS 3.4, Custom Stitch CSS Tokens, Radix UI Primitives, Framer Motion 12, Lucide Icons |
| **Backend & Storage** | Supabase (PostgreSQL, Auth, Row-Level Security, Storage Buckets) |
| **Authoring & Rendering** | BlockNote 0.46, Mantine 8, `react-markdown`, `remark-gfm`, `rehype-highlight`, `rehype-sanitize` |
| **Interactive Visuals** | Custom SVG Statistical Charts (`sop-math.ts`), Leaflet 1.9 Maps, `next/og` Dynamic Social Cards |
| **Verification & CI** | Node.js Native Test Runner (`node --test`), 4-Tier E2E Verification Suite, ESLint 9, GitHub Actions |

---

## Project Structure

```text
├── docs/                        # Design prototypes, Stitch references, and screenshots
├── public/                      # Favicons, web manifest, static OG fallbacks, and 3D avatar
├── scripts/                     # Favicon generation and developer utility scripts
├── src/
│   ├── app/
│   │   ├── about/               # Career overview, 3-pillar capabilities, and experience
│   │   ├── admin/               # Protected CMS dashboard and content editors
│   │   ├── api/                 # Route handlers: /api/og, /api/search, /api/revalidate, /api/articles/import
│   │   ├── articles/            # Writing hub, article detail ([slug]), categories, series, and tags
│   │   ├── diary/               # Chronological engineering notes and reflections
│   │   ├── lab/                 # Interactive S&OP Safety Stock & Reorder Point Simulator
│   │   ├── projects/            # Case study directory and detail pages ([id])
│   │   ├── travel/              # Interactive Leaflet travel map and 9:16 story player
│   │   ├── layout.tsx           # Root shell, fonts, theme initializer, JSON-LD, and metadata
│   │   ├── page.tsx             # ISR home route fetching featured projects & latest writing
│   │   ├── robots.ts            # Crawler rules
│   │   ├── rss.xml/             # RSS 2.0 feed route handler
│   │   └── sitemap.ts           # Dynamic XML sitemap grounded in published Supabase records
│   ├── components/              # Navigation (Cmd+K), Hero diagram, Lab charts, Admin tabs, UI primitives
│   ├── contexts/                # Theme, Auth, Profile, and ContentAvailability providers
│   ├── integrations/supabase/   # Browser Supabase client and generated database types
│   └── lib/                     # S&OP math engine, metadata builder, ISR cache helpers, Markdown cleaners
├── supabase/
│   ├── migrations/              # Ordered SQL schema, indexes, RLS policies, and storage rules
│   ├── seeds/                   # Optional sample seed scripts
│   └── SETUP_ROLE_CLAIMS.md     # Admin authentication and RLS access model documentation
└── tests/
    ├── unit/                    # Fast deterministic unit tests (S&OP math, slugs, dates, Markdown)
    └── e2e/                     # 4-tier E2E verification runner (theme, Supabase sync, boundaries, journeys)
```

---

## Getting Started

### Prerequisites

- **Node.js** `20.9+` (`22 LTS` recommended — matches `.github/workflows/ci.yml`)
- **npm** `10+`
- A **Supabase** project ([supabase.com](https://supabase.com))

### 1. Clone & Install

```bash
git clone https://github.com/DevEssaAhmed/EssaAhmed.dev.git
cd EssaAhmed.dev
npm ci
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env.local`:

```bash
# macOS / Linux
cp .env.example .env.local

# Windows (PowerShell)
Copy-Item .env.example .env.local
```

Populate `.env.local` with your Supabase project URL and publishable (or anon) key:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your-key
```

> **Security Note:** Legacy deployments using `NEXT_PUBLIC_SUPABASE_ANON_KEY` are also supported automatically. Only expose publishable/anon keys to `NEXT_PUBLIC_*` variables — **never** place a `service_role` secret key in client environment variables.

### 3. Provision the Supabase Database

Apply all SQL files inside `supabase/migrations/` in chronological filename order (starting with `20250805020529_initial_schema.sql` through `20261019152825_remove_article_pillars_and_clean_platform.sql`) via the Supabase CLI (`supabase db push`) or the Supabase Dashboard SQL Editor.

In **Supabase Dashboard → Authentication → URL Configuration**, add your local (`http://localhost:3000`) and production (`https://essaahmed.dev`) URLs to the allowed Redirect URLs.

### 4. Start the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Admin CMS Access (`/admin`)

Content management lives at `/admin` (with login at `/admin/login`).

1. In the **Supabase Dashboard**, open **Authentication → Users** and click **Add User → Create New User**.
2. Sign in at `/admin/login` using those credentials.
3. Any authenticated user in your Supabase project is authorized by Row-Level Security (`public.is_portfolio_admin()`) and server route handlers (`/api/articles/import`, `/api/revalidate`) to manage profile details, projects, articles, diary entries, travel highlights, and storage uploads.

See [`supabase/SETUP_ROLE_CLAIMS.md`](supabase/SETUP_ROLE_CLAIMS.md) for full details and optional `app_metadata` role-claim hardening.

---

## Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the Next.js local development server on port `3000` |
| `npm run build` | Build the optimized production application |
| `npm run start` | Serve the compiled production build locally |
| `npm run lint` | Run ESLint across `src/` |
| `npm run test:unit` | Execute the Node.js unit test suite (`tests/unit/*.test.mjs`) |
| `npm test` | Execute the 4-tier E2E verification runner (`tests/e2e/runner.js`) |
| `npx tsc --noEmit` | Run strict TypeScript type-checking without emitting files |
| `npm run icons:generate` | Regenerate multi-size favicons and manifest icons from source SVG |

Targeted E2E tiers can also be executed directly:

```bash
node tests/e2e/runner.js --tier=1   # Feature coverage (theme, Supabase sync, responsive build)
node tests/e2e/runner.js --tier=2   # Boundary & corner cases (404s, fallbacks, empty states)
node tests/e2e/runner.js --tier=3   # Cross-feature integration
node tests/e2e/runner.js --tier=4   # End-to-end persona journeys
node tests/e2e/runner.js --report   # Generate TEST_EXECUTION_REPORT.md
```

---

## Deployment

This project is optimized for zero-config deployment on **Vercel** (or any Node.js host supporting Next.js 16 App Router):

1. Import the repository into Vercel.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` under **Project Settings → Environment Variables**.
3. Set your production domain (`https://essaahmed.dev`) as the **Site URL** in Supabase Auth settings.
4. Publishing or updating content in `/admin` automatically triggers `/api/revalidate` to purge stale ISR caches (`site-shell`, `/`, `/projects`, `/articles`, `/sitemap.xml`, `/rss.xml`).

---

## Connect

- **Portfolio:** [essaahmed.dev](https://essaahmed.dev)
- **GitHub:** [@DevEssaAhmed](https://github.com/DevEssaAhmed)
- **LinkedIn:** [linkedin.com/in/essa-ahmed](https://www.linkedin.com/in/essa-ahmed)
- **Email:** [essaahmedsiddiqui@gmail.com](mailto:essaahmedsiddiqui@gmail.com)
