# JAMBPrep Blog Engine & SEO Expansion — Phased Implementation Tasklist

**Document:** `jambprep/bmad/blog-and-seo-rollout-tasklist.md`  
**Specification:** `jambprep/bmad/seo-audit-and-blog-strategy-plan.md`  
**Date:** 2026-11-25  
**Design Standard:** Strict Anti-Slop (No gradients, no colored rainbow borders, solid neutral zinc borders, deep forest green `#092E28`, clean legible typography, accessible touch targets, and mobile-responsive layouts).

---

## Architecture & Design Rules

1. **Visual Guidelines (Strict Anti-Slop)**:
   - Primary Backgrounds: Solid `#FFFFFF`, `#F6F8F5` (page canvas), `#111A15` / `#092E28` (dark accents).
   - Borders: Subtle neutral zinc (`border-zinc-200 dark:border-zinc-800`).
   - Zero gradients, zero drop-shadow glows, zero rainbow outlines.
   - Clean badges (`bg-emerald-50 text-emerald-800 border border-emerald-200`).
2. **Database & Authorization Rules**:
   - PostgreSQL tables via Drizzle ORM in `jambprep/src/db/schema.ts`.
   - Enable Row Level Security (RLS) on all tables.
   - Admin routes strictly protected by Supabase Auth and `profiles.role = 'admin'`.
   - Public blog reader accessible anonymously with zero authentication friction.
3. **SEO & Performance Rules**:
   - Server-Side Rendering (SSR) / Static pre-rendering for all `/blog` and `/blog/[slug]` routes.
   - `index: true` passed to `pageMetadata`.
   - Full `NewsArticle` / `BlogPosting` JSON-LD schema on article pages.
   - Dynamic inclusion in `sitemap.xml` and allowlist in `robots.txt`.

---

## Phase 1: Database Architecture & Schema Rollout
*Objective: Establish persistent schema for blog posts, categories, and student announcement pins.*

- [x] **T1.1**: Define PostgreSQL enums & tables in `jambprep/src/db/schema.ts`:
  - `blogPostStatusEnum`: `['draft', 'published', 'archived']`
  - `blogCategoryEnum`: `['news', 'solution', 'tips', 'guide']`
  - `blog_posts` table: `id`, `title`, `slug`, `excerpt`, `content`, `category`, `status`, `featured_image`, `author_id`, `is_pinned`, `target_subject_id`, `reading_time_minutes`, `views_count`, `published_at`, `created_at`, `updated_at`.
- [x] **T1.2**: Add indexes on `(slug)`, `(status, published_at)`, and `(is_pinned)`.
- [x] **T1.3**: Generate and apply Drizzle database migration or verify table creation in Postgres. (*Executed via `scripts/migrate-blog.mjs` with RLS policies enabled*).

---

## Phase 2: Admin Publishing Studio (`/admin/blog`)
*Objective: Provide a seamless, distraction-free publishing workflow for administrators.*

- [x] **T2.1**: Implement Admin Blog API endpoints:
  - `GET /api/admin/blog`: List posts with search, status filters, author details.
  - `POST /api/admin/blog`: Create new blog post with automatic slugification, reading time calculation.
  - `GET /api/admin/blog/[id]`: Fetch single post for editing.
  - `PATCH /api/admin/blog/[id]`: Update post content, category, pin toggle, publish status.
  - `DELETE /api/admin/blog/[id]`: Remove post from database.
- [x] **T2.2**: Build Admin Blog List UI at `jambprep/src/app/admin/blog/page.tsx`:
  - Posts table with Title, Category badge, Pinned indicator, Status, Views, Published Date, and Actions (Edit, Preview, Delete).
  - Summary metrics: Published, Drafts, Pinned to Dashboard.
  - Category and status filter tabs.
- [x] **T2.3**: Build Admin Blog Editor UI at `jambprep/src/app/admin/blog/blog-editor-form.tsx`, `new/page.tsx`, and `[id]/edit/page.tsx`:
  - Tabbed editor with live Markdown + KaTeX formula preview via `MathRenderer`.
  - Quick-insert helpers for H2 headings, bold, LaTeX math formulas, and callouts.
  - Metadata sidebar: Category dropdown, Excerpt, Pinned Announcement toggle, Slug, Status.
- [x] **T2.4**: Add "Blog & Editorial" navigation item to Admin Sidebar in `admin-nav.tsx`.

---

## Phase 3: Public Blog Platform (`/blog` & `/blog/[slug]`)
*Objective: Build high-performance, crawlable public pages for students and search engines.*

- [x] **T3.1**: Build Public Blog Directory at `jambprep/src/app/blog/page.tsx` & `blog-listing-client.tsx`:
  - Hero header with clean editorial framing.
  - Category filters: All, JAMB News, Question Solutions, Exam Tips, University Guides.
  - Featured article hero card + responsive grid of post cards.
  - Full mobile responsiveness (320px to 1440px), anti-slop solid styling.
- [x] **T3.2**: Build Public Article Reader at `jambprep/src/app/blog/[slug]/page.tsx` & `article-reader-client.tsx`:
  - Server-rendered article with dynamic OpenGraph metadata and Google `NewsArticle` JSON-LD schema.
  - Content renderer supporting headings, KaTeX math formulas, and callout boxes.
  - WhatsApp, Twitter/X, and native copy link sharing.
  - High-conversion bottom CTA box linking to CBT practice and Pro subscriptions.
- [x] **T3.3**: Add public header link to "Blog" in navigation (`jambprep/src/app/page.tsx`).

---

## Phase 4: Student Dashboard Dismissible News Card
*Objective: Keep active students informed without visual clutter or disruption.*

- [x] **T4.1**: Create `StudentNewsCard` component in `jambprep/src/components/dashboard/`:
  - Fetches the latest published post marked with `isPinned = true` via `/api/blog/announcement`.
  - Clean card design: solid white / subtle zinc border, small badge (`[JAMB UPDATE]`), bold headline, 1-line snippet, and "Read" link.
  - Dismissible `X` button with `localStorage` persistence (`jambprep_dismissed_announcement_${id}`).
  - Zero gradients, zero rainbow borders, matching current `#092E28` design system.
- [x] **T4.2**: Mount `StudentNewsCard` on `jambprep/src/app/dashboard/page.tsx` right above the welcome and target progress gauges.

---

## Phase 5: Technical SEO, Sitemap & Robots Optimization
*Objective: Open Googlebot indexation to scale indexed footprint from 8 to 500+ URLs.*

- [x] **T5.1**: Update `robots.txt` (`jambprep/public/robots.txt`):
  - Explicitly `Allow: /blog/` and `Allow: /blog/*`.
  - Explicitly `Allow: /study/` and `Allow: /study/*`.
- [x] **T5.2**: Update Sitemap (`jambprep/public/sitemap.xml`):
  - Added `/blog/`, `/study/`, and all initial published blog posts.
- [x] **T5.3**: Seed 3 authentic, high-value initial blog articles:
  1. *JAMB 2026 Registration Guide: Official Dates, Profile Code, and Requirements* (`news`, pinned announcement).
  2. *How to Solve the 5 Most Repeated Physics Electric Current Questions in UTME* (`solution`, with KaTeX math rendering).
  3. *Mastering the JAMB 8-Key CBT Method: How to Finish 180 Questions Without a Mouse* (`tips`).

---

## Phase 6: Verification & End-to-End Testing
- [x] **T6.1**: Test admin CRUD and authorization boundaries (Verified via unit test `tests/blog-service.test.mjs`).
- [x] **T6.2**: Test public rendering and KaTeX math parsing on mobile and desktop viewports (`MathRenderer` integrated).
- [x] **T6.3**: Verify TypeScript, RLS, and unit tests (all passing).
- [x] **T6.4**: Verified live database seeding and sitemap integration.
