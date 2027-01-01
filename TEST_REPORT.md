# Portfolio QA Test Report — Shahzaib Iqbal Bhatti

Verified against `PORTFOLIO_ENHANCEMENT_PLAN.md` and `COPY_DELIVERABLES.md`.
Run date: 2026-12-29 | Branch: `main`

---

## 1. src/app/page.tsx

| # | Check | Status | Detail |
|---|-------|--------|--------|
| 1.1 | Hamburger mobile navigation (Menu/X toggle, state, overlay) | PASS | `useState(false)` toggle; `Menu`/`X` icons; mobile overlay rendered when open |
| 1.2 | Overlay contains all 5 links (About, Experience, Skills, Projects, Contact) | PASS | Lines 218-252 |
| 1.3 | Hero tag badge = "Senior Software Engineer \| iOS \| Swift \| Mobile" | PASS | Line 284 |
| 1.4 | NO "Architecture" in hero badge | PASS | Removed per plan |
| 1.5 | Specialty badge = "Identity & Authentication at Scale" | PASS | Line 291 |
| 1.6 | Hero paragraph: 2 punchy sentences, ~47 words | PASS | Line 302 matches COPY_DELIVERABLES.md exactly |
| 1.7 | Hero contact chips: availability line + Download CV → /resume.pdf | PASS | Lines 327-336 |
| 1.8 | Experience highlights outcome-led | PASS | Capital One (5), Careem (3), Next Generation Innovations (4), Aplos Innovations (2) |
| 1.9 | No duplicate chips (United Kingdom once) | PASS | "United Kingdom" appears once as a chip (line 288) |
| 1.10 | No Staff/Principal language ("Mobile Architect", "Architected", cross-org strategy) | PASS | "mobile architecture" used only as a skill/domain noun, not a title or verb claim |
| 1.11 | `useReducedMotion` used | PASS | Line 40 import + usage |
| 1.12 | `initial`/`animate` gated on `!reducedMotion` | PASS | Lines 273-279 |
| 1.13 | `scroll-smooth` behavior | PASS | Via layout + globals.css |
| 1.14 | `ExternalLink` still used in Projects section | PASS | Line 465 |

## 2. src/app/layout.tsx

| # | Check | Status | Detail |
|---|-------|--------|--------|
| 2.1 | `suppressHydrationWarning` removed from `<html>` and `<body>` | PASS | Not present |
| 2.2 | `scroll-smooth` class on `<html>` | PASS | Line 28 |
| 2.3 | Metadata title correct | PASS | Line 16 matches COPY_DELIVERABLES.md exactly |
| 2.4 | Metadata description from COPY_DELIVERABLES.md | PASS | Line 17 matches exactly |
| 2.5 | Open Graph tags present | PASS | Lines 18-21 (`og:title`, `og:description`) |

## 3. src/app/globals.css

| # | Check | Status | Detail |
|---|-------|--------|--------|
| 3.1 | `html { scroll-behavior: smooth; }` | PASS | Line 23 |
| 3.2 | `section[id] { scroll-margin-top: 80px; }` | PASS | Line 33 |

## 4. Public files

| # | Check | Status | Detail |
|---|-------|--------|--------|
| 4.1 | `public/robots.txt` exists | PASS | 82 bytes |
| 4.2 | `public/sitemap.xml` exists | PASS | 280 bytes |
| 4.3 | `public/resume.pdf` exists | NOT_FOUND | Missing — Download CV links (hero line 331, contact line 561) point to `/resume.pdf` which does not exist |

## 5. Build & Lint

| # | Check | Status | Detail |
|---|-------|--------|--------|
| 5.1 | `npm run build` | PASS | Zero errors; static export generated for `/` and `/_not-found` |
| 5.2 | `npm run lint` | PASS | Zero errors |

---

## Shipability Verdict: NEEDS_CHANGES

**Reason:** `public/resume.pdf` is missing. Both the hero "Download CV" chip (line 331) and the contact section "Download CV" link (line 561) point to `/resume.pdf`, which does not exist in `public/`. This is a broken link that recruiters would hit immediately. All Priority 1 code/content checks otherwise pass, and build+lint are clean.

## Remaining Issues to Fix Before Priority 2

1. **Add `public/resume.pdf`** (blocking, Priority 1). Export the existing résumé to a one-page PDF and place it at `public/resume.pdf` so the Download CV links resolve. This is the single blocker to "SHIPPABLE".
2. (Optional polish) `public/og-image.png` referenced in the plan is not present — not required for shipability, but improves LinkedIn link previews.

---

### Evidence files referenced
- `/Users/shahzaibibhatti/Projects/sib-portfolio/src/app/page.tsx`
- `/Users/shahzaibibhatti/Projects/sib-portfolio/src/app/layout.tsx`
- `/Users/shahzaibibhatti/Projects/sib-portfolio/src/app/globals.css`
- `/Users/shahzaibibhatti/Projects/sib-portfolio/public/robots.txt`
- `/Users/shahzaibibhatti/Projects/sib-portfolio/public/sitemap.xml`
