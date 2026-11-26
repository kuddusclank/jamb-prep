# BMAD Strategy & Research: SEO Audit, Competitor Analysis, and Blog Content Engine for JAMBPrep

**Date:** 2026-11-25  
**Domain:** `https://jambprep.lecterniq.com` & `https://lecterniq.com`  
**Status:** Strategy & Brainstorming Phase (No Design / No Code)  
**Primary Goal:** Uncover the exact reasons JAMBPrep currently ranks on Page 6–7 of Google, analyze why competitors rank directly below `jamb.gov.ng`, and design the technical SEO roadmap and Admin Blog/News engine to capture top 3 search visibility.

---

## 1. Executive Summary & The Current Reality

When prospective Nigerian candidates search for **"JAMB"**, **"JAMB CBT practice"**, or **"JAMB past questions"**, Google surfaces:
1. **The Official Authority:** `jamb.gov.ng` / `efacility.jamb.gov.ng` (JAMB's official portal).
2. **Top Tier Content & Resource Hubs:** **Myschool.ng**, **Allschool.ng**, **Flashlearners.com**, **TestDriller**, **Acadmate**, and **Awajis**.
3. **JAMBPrep by LecternIQ:** Currently buried on **Page 6 or 7** (position ~50–70).

### The Paradox:
JAMBPrep's product experience (offline PWA, zero-data caching, 8,400+ verified questions, clean anti-slop design, KaTeX math rendering, and sub-15ms response times) is technically and pedagogically superior to competitors' ad-ridden, clunky portals. 

However, **Google does not rank software functionality—Google ranks indexable, crawlable text, topical authority, search intent satisfaction, and domain popularity.**

---

## 2. Root Cause Audit: Why JAMBPrep is on Page 6–7

Our forensic crawl and codebase audit of `jambprep` reveals five fundamental SEO barriers:

### Root Cause 1: The "Walled Garden" Barrier (Indexable Footprint Deficit)
* **Competitors (Myschool, Flashlearners):** Have **50,000 to 200,000+ publicly indexed URLs** on Google. Every past question from 2010 to 2024 has its own public, crawlable URL (e.g. `myschool.ng/classroom/physics/2021/question-15`). Every syllabus topic has an open page.
* **JAMBPrep:** Has only **8 to 10 indexable URLs** in `sitemap.xml` (`/`, `/pricing`, `/combinations`, `/schools`, `/login`, `/register`, `/privacy`, `/terms`).
* **The Trap:** All 8,400+ questions, step-by-step solutions, 25 subjects, and 250+ syllabus revision notes are locked behind authentication and explicitly blocked in `robots.txt` (`Disallow: /practice/`, `Disallow: /mock/`, `Disallow: /exam/`). To Googlebot, JAMBPrep looks like a thin 8-page brochure website rather than an educational powerhouse.

### Root Cause 2: Zero Timely Editorial & News Content (No Blog/News Engine)
* **Search Behavior:** Over 70% of JAMB search volume is seasonal and news-driven:
  * *"When is JAMB 2026 registration starting?"*
  * *"Prescribed novel for 2026 JAMB English"*
  * *"UNILAG cut-off mark for Medicine"*
  * *"JAMB reprint date"*
* **Current Gap:** JAMBPrep has zero editorial pages, zero news updates, and zero blog articles. Without timely updates, Google's "Query Deserves Freshness" (QDF) algorithm completely ignores the domain for high-volume search queries.

### Root Cause 3: Disallowed & Missing Public Educational Routes
* In `jambprep/public/robots.txt`:
  ```txt
  Disallow: /practice/
  Disallow: /mock/
  Disallow: /exam/
  Disallow: /dictionary/
  Disallow: /study/  <-- (Currently omitted from allowlist and sitemap)
  ```
  The newly built 3-tier Study Revision Platform (containing comprehensive notes and strategies for all 25 UTME subjects) is completely invisible to search engines.

### Root Cause 4: Thin Schema Markup
* Current schema in `RootLayout` (`jambprep/src/app/layout.tsx`):
  * Only a generic `WebSite` JSON-LD object.
* Competitors use rich, actionable schemas:
  * `Quiz` & `Question` / `Answer` schema for sample questions (generating rich snippets with interactive answers directly on Google).
  * `NewsArticle` / `BlogPosting` schema for announcements.
  * `FAQPage` schema (collapsible accordions in Google search results).
  * `Course` schema for UTME subjects.

### Root Cause 5: Domain Age & Inbound Link Equity
* `lecterniq.com` and `jambprep.lecterniq.com` are young domains. Educational search engines heavily weigh trust signals. Without high-value link-earning assets (such as free syllabus guides, downloadable study schedules, or breaking news citations), the domain lacks external citation equity.

---

## 3. Competitive Landscape: How Myschool & Flashlearners Dominate

| SEO Factor | Myschool.ng / Flashlearners | Current JAMBPrep | What JAMBPrep Needs to Overtake Them |
| :--- | :--- | :--- | :--- |
| **Indexed Pages** | 100,000+ | ~10 | 500+ high-yield public programmatic & editorial pages |
| **Publishing Frequency** | 5–15 articles / day | 0 | 2–4 weekly authoritative posts (news, solutions, hacks) |
| **Public Question Previews** | Full questions indexed | None (walled garden) | Public "Question of the Day" & topic sample archives with `Question/Answer` Schema |
| **Syllabus / Notes Indexing** | Partial, messy | Rich notes hidden | Expose public canonical syllabus & study guides |
| **Course Combinations** | Basic tables | Interactive client tool | Programmatic static pages for top 50 courses (`/combinations/medicine`) |
| **Freshness (QDF)** | High (instant news) | Stale (static pages) | Admin Blog publishing real-time JAMB bulletins & tips |

---

## 4. The Blog & Content Strategy (Brainstorming & Feature Blueprint)

To capture search queries immediately adjacent to `jamb.gov.ng`, the Blog must not be a generic corporate feed. It must be a **specialized JAMB Intelligence Hub**.

### A. Four Core Content Pillars

1. **Official JAMB News & Verified Alerts ("JAMB Pulse")**:
   - Official dates: registration, novel announcement, mock exams, slip reprint, main UTME dates.
   - Policy changes: accreditation lists, CBT center updates, 60019/55019 profile code guidelines.
   - High search volume, high click-through rate from prospective candidates and parents.

2. **"Question Breakdown & Solution of the Day"**:
   - Deconstructing past questions with tricky options (e.g. concord in Use of English, organic reaction mechanisms in Chemistry, electric fields in Physics).
   - Rendered with KaTeX formulas and step-by-step reasoning.
   - Includes a direct CTA: *"Practice 40 more questions like this in CBT Practice mode"*.

3. **"Did You Know?" & Exam Hacks**:
   - Mastering the JAMB 8-key method (A, B, C, D, N, P, S) on the onscreen keyboard.
   - How the onscreen calculator works (and what operations it cannot do).
   - Negative marking myths debunked.
   - Time-management formulas: 180 questions in 120 minutes = 40 seconds per question.

4. **University & Course Strategic Guides**:
   - *"Top 10 most competitive courses in UNILAG and their aggregate requirements."*
   - *"Subject combinations for Nursing Science: Avoid the O-Level English error."*
   - High conversion rate for serious candidates seeking admission.

---

### B. Admin Publishing Workflow (Admin Portal)

Admins need a frictionless, distraction-free publishing studio inside the existing admin area (`/admin/`):

1. **Post Metadata**:
   - `Title`: Auto-generates clean, SEO-optimized URL slug (e.g. `/blog/jamb-2026-registration-date-announced`).
   - `Category / Pillar`: News, Question Solution, Exam Tips, Subject Focus, Fun Fact.
   - `Target Subject` (Optional): Tagged to Physics, English, Chemistry, etc., to link back to the study syllabus.
   - `Featured Image / OG Card`: Standard 1200×630 preview for WhatsApp and Twitter sharing.
   - `Excerpt / Meta Description`: 155-character summary for Google SERP snippets.
   - `Target Keyword`: Focus keyword for automated SEO hygiene checks.

2. **Editorial Editor**:
   - Markdown + KaTeX math support ($...$ and $$...$$).
   - Callout boxes for *"JAMB Trap Alert"* and *"Key Takeaway"*.
   - Interactive question embed block (admins can embed an active question from the question bank directly into the article).

3. **Status & Scheduling**:
   - `Draft`, `Published`, and `Archived`.
   - `Published At` date with support for future scheduled releases.
   - `Pin to Student Dashboard`: Toggle to highlight critical news in the student area.

---

### C. Student Dashboard Experience (Dismissible News Card)

As brainstormed with the user:
- **Location:** Positioned on the Student Overview / Dashboard (`/dashboard`) right below or alongside the quick stats.
- **Visual Design:** Clean, distraction-free, solid background matching LecternIQ's `#092E28` and neutral `#f4f4f5` design system (zero gradients, zero rainbow borders).
- **Functionality:**
  - Displays the latest headline, category badge (e.g., `[JAMB ALERT]`, `[EXAM TIP]`), and reading time.
  - **Dismissible State:** A subtle close button (`X`) that lets the student hide the card.
  - **Smart Storage:** Uses local persistence (`localStorage` with post ID and timestamp) so once dismissed, that specific announcement remains hidden unless an admin publishes an urgent *breaking news* post.
  - "Read More" opens a lightweight slide-over modal or navigates to `/blog/[slug]`.

---

## 5. The "Trojan Horse" Strategy: Programmatic SEO to Rank Next to JAMB Portal

To challenge Myschool and rank on Page 1 right under `jamb.gov.ng`, JAMBPrep will implement a 3-prong programmatic indexation engine:

```
[Candidate Google Query] 
        │
        ├──> "JAMB 2026 Registration Date" ───> /blog/jamb-2026-registration-date (Blog Engine)
        │
        ├──> "JAMB Subject Combination for Medicine" ───> /combinations/medicine-and-surgery (Public Static Page)
        │
        ├──> "Physics Current Electricity JAMB questions" ───> /study/physics/current-electricity (Public Syllabus Preview)
        │
        └──> Google Search Rich Snippets ───> Structured Data (FAQPage, Quiz, NewsArticle Schema)
```

1. **Public Static Study Previews (`/study/[subject]/[topic]`)**:
   - Prerender canonical study notes for the 25 official subjects with public access.
   - Show 3 sample practice questions with step-by-step explanations, then prompt login/signup for the full CBT simulation.
2. **Dynamic Course Combination Pages (`/combinations/[course-slug]`)**:
   - Generate static routes for the top 100 courses (Medicine, Law, Computer Science, Nursing, Accounting).
   - Display official faculty prerequisites, UTME combinations, and typical departmental cut-offs.
3. **Structured Data Rich Results**:
   - Inject Google `Quiz` and `Question/Answer` schema on public question pages to get interactive accordion snippets on mobile Google searches.

---

## 6. Next Steps & Execution Milestones (Post-Brainstorming)

1. **Review & Alignment**:
   - Confirm content pillars and admin publishing schema with the user.
2. **Database Schema Design (Drizzle ORM / Postgres)**:
   - Draft `blog_posts`, `blog_categories`, and `blog_tags` tables with slug, author, status, and view metrics.
3. **Admin Portal UI Workflow**:
   - Design `/admin/blog` management interface (list, create, edit, preview).
4. **Public Blog Route & Student Dashboard Card**:
   - Implement `/blog` directory and `/blog/[slug]` article reader with SSR.
   - Implement dismissible announcement card in `/dashboard`.
5. **XML Sitemap & Robots Allowlist Expansion**:
   - Dynamically generate `sitemap.xml` to include all published blog posts and public study guides.
