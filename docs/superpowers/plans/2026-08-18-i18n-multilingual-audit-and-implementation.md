# Kế Hoạch Rà Soát & Bổ Sung Đa Ngôn Ngữ (i18n) Cho Toàn Bộ Website (VI & EN)

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rà soát toàn bộ dự án, hoàn thiện bản dịch song ngữ Anh - Việt (EN & VI) cho tất cả các trang (`/company/*`, `/industries/*`, `/solutions`, `/case-studies/*`, `/contact`), components (`LeadershipGrid`, `TeamMembersGrid`, `IndustryPageShell`, `SolutionPageShell`, `SolutionHero`, `CompanyHero`), và đăng ký đầy đủ các namespace trong hệ thống `next-intl`.

**Architecture:** Mở rộng hệ thống i18n hiện có (dựa trên `next-intl` với locale negotiation qua cookie `NEXT_LOCALE` / headers), bổ sung các translation namespace theo module (`company.json`, `industries.json`, `caseStudies.json`, mở rộng `solutions.json`, `contact.json`, `common.json`), và chuyển các text cứng còn sót sang sử dụng `useTranslations()`.

**Tech Stack:** Next.js 15 App Router, `next-intl`, TypeScript, Tailwind CSS, Framer Motion.

## Global Constraints
- Duy trì cấu trúc URL hiện tại (không dùng URL prefix, chuyển đổi ngôn ngữ mượt mà qua cookie và component `LanguageSwitcher`).
- Bắt buộc cung cấp đầy đủ cả 2 file `messages/en/*.json` và `messages/vi/*.json` tương ứng cho mọi namespace.
- Bản dịch tiếng Việt tự nhiên, chuyên nghiệp theo ngữ cảnh IT, AI, Blockchain và chuyển đổi số doanh nghiệp.
- Không để sót hardcoded strings trong bất kỳ trang nào.

---

### Task 1: Bổ Sung & Cập Nhật Các File Từ Điển Bản Dịch (`messages/en/` & `messages/vi/`)

**Files:**
- Create: `messages/en/company.json`
- Create: `messages/vi/company.json`
- Create: `messages/en/industries.json`
- Create: `messages/vi/industries.json`
- Create: `messages/en/caseStudies.json`
- Create: `messages/vi/caseStudies.json`
- Modify: `messages/en/solutions.json`
- Modify: `messages/vi/solutions.json`
- Modify: `messages/en/contact.json`
- Modify: `messages/vi/contact.json`
- Modify: `messages/en/common.json`
- Modify: `messages/vi/common.json`

**Interfaces:**
- Produces: Các namespace dịch thuật `company`, `industries`, `caseStudies`, `solutions`, `contact`, `common` với đầy đủ key cho tiếng Anh và tiếng Việt.

- [ ] **Step 1: Tạo `messages/en/company.json` và `messages/vi/company.json`**
  - Bao gồm nội dung cho các trang: About (timeline, core values, experience blurb, better together), Careers (people first, launchpad, 8 benefits items, onboarding), Team (intro, leadership roles & bios, team members), Why Us (3 pillars, how we do it, impact banner).

- [ ] **Step 2: Tạo `messages/en/industries.json` và `messages/vi/industries.json`**
  - Bao gồm: Hero overview, sector transformation blurb, 9 ngành công nghiệp (Manufacturing, Logistics, Healthcare, Banking, Consulting, Non-profit, Telemedicine, Dating, Fintech), 3 card lợi ích domain-specific, và các nhãn mặc định cho `IndustryPageShell`.

- [ ] **Step 3: Tạo `messages/en/caseStudies.json` và `messages/vi/caseStudies.json`**
  - Bao gồm: Tiêu đề trang Case Studies, danh sách 6 dự án mẫu, các nhãn chi tiết (Challenge, Solution, Results, Technologies Used).

- [ ] **Step 4: Mở rộng `messages/en/solutions.json` và `messages/vi/solutions.json`**
  - Bổ sung nội dung trang tổng quan Solutions (`/solutions`), các lý do chọn lựa (`whyItems`), Infinilab Edge, và các nhãn mặc định của `SolutionPageShell` (Selected projects, View all Case Studies, v.v.).

- [ ] **Step 5: Bổ sung `messages/en/contact.json`, `messages/vi/contact.json`, `common.json`**
  - Bổ sung banner header của Contact page và các nút bấm / nhãn tái sử dụng chung.

---

### Task 2: Đăng Ký Tất Cả Namespaces Mới Vào `i18n/request.ts`

**Files:**
- Modify: `i18n/request.ts`

**Interfaces:**
- Consumes: JSON files từ `messages/{locale}/{namespace}.json`
- Produces: Object chứa tất cả translations cho `NextIntlClientProvider`

- [ ] **Step 1: Cập nhật danh sách namespaces trong `i18n/request.ts`**
  ```ts
  const namespaces = [
    "common",
    "header",
    "footer",
    "home",
    "contact",
    "solutions",
    "notFound",
    "company",
    "industries",
    "caseStudies",
  ] as const;
  ```

---

### Task 3: Chuyển Đổi Nhóm Trang Company & Components (`/company/*`)

**Files:**
- Modify: `app/company/about/page.tsx`
- Modify: `app/company/careers/page.tsx`
- Modify: `app/company/team/page.tsx`
- Modify: `app/company/why-us/page.tsx`
- Modify: `components/sections/LeadershipGrid.tsx`
- Modify: `components/sections/TeamMembersGrid.tsx`

- [ ] **Step 1: Cập nhật `app/company/about/page.tsx` sử dụng `useTranslations("company.about")`**
- [ ] **Step 2: Cập nhật `app/company/careers/page.tsx` sử dụng `useTranslations("company.careers")`**
- [ ] **Step 3: Cập nhật `app/company/team/page.tsx` sử dụng `useTranslations("company.team")`**
- [ ] **Step 4: Cập nhật `app/company/why-us/page.tsx` sử dụng `useTranslations("company.whyUs")`**
- [ ] **Step 5: Cập nhật `LeadershipGrid.tsx` & `TeamMembersGrid.tsx` dùng `useTranslations("company.leadership")` và `useTranslations("company.teamMembers")`**

---

### Task 4: Chuyển Đổi Nhóm Trang Industries & Shell (`/industries/*`)

**Files:**
- Modify: `app/industries/page.tsx`
- Modify: `components/sections/IndustryPageShell.tsx`

- [ ] **Step 1: Cập nhật `app/industries/page.tsx` sử dụng `useTranslations("industries")`**
- [ ] **Step 2: Cập nhật `IndustryPageShell.tsx` sử dụng `useTranslations("industries.shell")` cho các chuỗi mặc định & nhãn nút bấm**

---

### Task 5: Chuyển Đổi Trang Solutions Tổng Quan, SolutionHero & SolutionPageShell

**Files:**
- Modify: `app/solutions/page.tsx`
- Modify: `components/sections/SolutionHero.tsx`
- Modify: `components/sections/SolutionPageShell.tsx`

- [ ] **Step 1: Cập nhật `app/solutions/page.tsx` sử dụng `useTranslations("solutions.overview")`**
- [ ] **Step 2: Cập nhật `SolutionHero.tsx` sử dụng nhãn mặc định từ translations khi không truyền props**
- [ ] **Step 3: Cập nhật `SolutionPageShell.tsx` sử dụng `useTranslations("solutions.shell")` cho các nhãn mặc định ("Selected projects", "View all Case Studies", CTA, v.v.)**

---

### Task 6: Chuyển Đổi Trang Case Studies & Trang Contact

**Files:**
- Modify: `app/case-studies/page.tsx`
- Modify: `app/case-studies/[slug]/page.tsx`
- Modify: `app/contact/page.tsx`

- [ ] **Step 1: Cập nhật `app/case-studies/page.tsx` sử dụng `useTranslations("caseStudies")`**
- [ ] **Step 2: Cập nhật `app/case-studies/[slug]/page.tsx` sử dụng `useTranslations("caseStudies.detail")`**
- [ ] **Step 3: Cập nhật `app/contact/page.tsx` sử dụng `useTranslations("contact.hero")`**

---

### Task 7: Kiểm Tra & Xác Thực Toàn Diện (Build & Typecheck)

- [ ] **Step 1: Chạy Next.js build để đảm bảo không có lỗi type hoặc missing key nào**
  - Run: `npm run build`
  - Expected: Build thành công (Zero errors)
- [ ] **Step 2: Kiểm tra chuyển đổi qua lại giữa EN và VI trên giao diện**
