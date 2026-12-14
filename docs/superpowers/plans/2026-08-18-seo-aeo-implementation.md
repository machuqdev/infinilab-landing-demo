# SEO & AEO Optimization Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement full-stack SEO (metadata, sitemap, robots, OpenGraph) and AEO (JSON-LD schemas, AI crawler permissions, llms.txt) for Infinilab.

**Architecture:** Centralized SEO & JSON-LD helpers (`lib/seo.ts`, `lib/schema.ts`) integrated with Next.js App Router native metadata endpoints (`app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`) and AI answer engine resource files (`public/llms.txt`, `public/llms-full.txt`).

**Tech Stack:** Next.js 16 (App Router), TypeScript, Schema.org JSON-LD, next-intl.

---

### Task 1: Create SEO and Schema Helper Utilities

**Files:**
- Create: `lib/seo.ts`
- Create: `lib/schema.ts`

**Interfaces:**
- Produces: `SITE_CONFIG`, `constructMetadata()`, `generateOrganizationSchema()`, `generateWebSiteSchema()`, `generateServiceSchema()`, `generateFAQSchema()`, `generateBreadcrumbSchema()`.

- [ ] **Step 1: Write `lib/seo.ts` with metadata generator and constants**
- [ ] **Step 2: Write `lib/schema.ts` with JSON-LD typed generators for Organization, WebSite, Services, FAQ, Breadcrumbs**
- [ ] **Step 3: Test types and verify imports compile cleanly**

---

### Task 2: Implement Native Next.js App Router Metadata Routes

**Files:**
- Create: `app/sitemap.ts`
- Create: `app/robots.ts`
- Create: `app/manifest.ts`

- [ ] **Step 1: Write `app/sitemap.ts` to cover all 25+ dynamic and static routes with priorities and lastModified**
- [ ] **Step 2: Write `app/robots.ts` configured for Google/Bing and explicitly authorizing AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`, etc.)**
- [ ] **Step 3: Write `app/manifest.ts` for PWA & mobile bookmarking standards**

---

### Task 3: Create AEO LLM Context Files & Missing Static Assets

**Files:**
- Create: `public/llms.txt`
- Create: `public/llms-full.txt`
- Create: `public/assets/grid-pattern.svg`

- [ ] **Step 1: Write `public/llms.txt` following standard AI crawler documentation format**
- [ ] **Step 2: Write `public/llms-full.txt` with detailed technical services, technology stack, and company profile**
- [ ] **Step 3: Create `public/assets/grid-pattern.svg` to resolve 404 asset request in dev logs**

---

### Task 4: Integrate Enhanced Metadata & JSON-LD Schemas into Layout and Pages

**Files:**
- Modify: `app/layout.tsx`
- Modify: `app/page.tsx`

- [ ] **Step 1: Update `app/layout.tsx` with enhanced `generateMetadata()` using `constructMetadata()` and inject global Organization + WebSite JSON-LD**
- [ ] **Step 2: Update `app/page.tsx` with Service & FAQ schemas for rich snippets and answer engine indexing**
- [ ] **Step 3: Fix logo/mascot image dimensions to avoid aspect ratio warning**

---

### Task 5: Verification & Build Check

**Files:**
- Verify: Full workspace

- [ ] **Step 1: Run `npm run build` to verify all metadata routes, schemas, and pages compile without errors**
- [ ] **Step 2: Validate generated output and create walkthrough**
