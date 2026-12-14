# Comprehensive SEO & AEO (Answer Engine Optimization) Specification

**Date:** 2026-08-18  
**Project:** Infinilab Landing Page (`landingpage_infinilab`)  
**Target Domain:** `https://infinilab.asia`  

---

## 1. Objectives & Overview
- **SEO (Search Engine Optimization)**: Provide first-class technical SEO with multilingual metadata (`en` & `vi`), canonical links, OpenGraph / Twitter Cards, XML Sitemap, Robots configuration, and Web App Manifest.
- **AEO / GEO (Answer Engine & Generative Engine Optimization)**: Enable AI search engines (Perplexity AI, ChatGPT Search, Claude, Google Gemini/SGE) to discover, understand, and accurately cite Infinilab through structured JSON-LD schemas and LLM context files (`llms.txt`, `llms-full.txt`).
- **Core Web Vitals & Assets**: Fix 404 missing asset (`/assets/grid-pattern.svg`) and Next.js image ratio warnings.

---

## 2. Architecture & Components

### 2.1. SEO & Schema Utilities (`lib/seo.ts`, `lib/schema.ts`)
- **`lib/seo.ts`**:
  - `SITE_CONFIG`: Base URL (`https://infinilab.asia`), company name, default titles, descriptions, social handles, keywords.
  - `constructMetadata({ title, description, path, locale, image, noIndex })`: Generates standard Next.js `Metadata` with canonical, alternates (EN/VI/x-default), OpenGraph, Twitter, and robots instructions.
- **`lib/schema.ts`**:
  - `generateOrganizationSchema()`: JSON-LD for Infinilab (name, logo, URL, contactPoint, sameAs).
  - `generateWebSiteSchema()`: JSON-LD for WebSite.
  - `generateServiceSchema({ name, description, serviceType, url })`: JSON-LD for software / AI / blockchain services.
  - `generateFAQSchema(faqs)`: JSON-LD for FAQ rich snippets (crucial for LLMs & Google Rich Results).
  - `generateBreadcrumbSchema(items)`: JSON-LD Breadcrumbs.

### 2.2. Native Next.js App Router Files
- **`app/sitemap.ts`**:
  - Returns `MetadataRoute.Sitemap` dynamically containing all main routes:
    - Homepage (`/`) - Priority 1.0
    - Solutions Hub & Sub-pages (`/solutions`, `/solutions/ai`, `/solutions/blockchain`, `/solutions/web`, `/solutions/mobile`, `/solutions/game-development`, `/solutions/ai-automation`, `/solutions/iot`, `/solutions/startup`, `/solutions/ecommerce`, etc.) - Priority 0.85
    - Industries Hub & Sub-pages (`/industries`, `/industries/banking-finance`, `/industries/retail`, `/industries/education`, `/industries/transportation`, `/industries/beauty-wellness`) - Priority 0.8
    - Company Pages (`/company/about`, `/company/why-us`, `/company/team`, `/company/careers`) - Priority 0.75
    - Case Studies (`/case-studies`, `/case-studies/[slug]`) - Priority 0.75
    - Contact Page (`/contact`) - Priority 0.8
- **`app/robots.ts`**:
  - Returns `MetadataRoute.Robots`.
  - Disallows `/api/*`.
  - Grants explicit crawl access to AI user-agents: `GPTBot`, `ClaudeBot`, `PerplexityBot`, `Google-Extended`, `Applebot-Extended`, `Amazonbot`, `meta-externalagent`, `cohere-ai`.
  - Specifies `sitemap: https://infinilab.asia/sitemap.xml`.
- **`app/manifest.ts`**:
  - Returns `MetadataRoute.Manifest` with PWA configurations, theme color (`#0052CC`), name, and icons.

### 2.3. LLM Optimization Files (`public/llms.txt`, `public/llms-full.txt`)
- **`public/llms.txt`**: Concise markdown synopsis following the standard `/llms.txt` specification for AI search crawlers. Explains who Infinilab is, core capabilities (AI engineering, Blockchain, Web & Mobile development, IoT, Game dev), technical stack, and direct contact details.
- **`public/llms-full.txt`**: In-depth context including detailed service descriptions, industry expertise, and enterprise case study highlights.

### 2.4. JSON-LD Integration & Layout Enhancement
- Update `app/layout.tsx` to inject the global Organization & WebSite schemas.
- Add structured Schema scripts to key landing and solution pages.
- Add fallback SVG `/public/assets/grid-pattern.svg` to prevent 404 console errors.

---

## 3. Verification & Testing
- Automated build validation (`npm run build`).
- Validate `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, `llms.txt` routes.
- Validate JSON-LD structured data with schema validation checkers.
