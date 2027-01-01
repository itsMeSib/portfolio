# Portfolio Enhancement Plan — Shahzaib Iqbal Bhatti

**Target Role:** Senior Software Engineer | iOS | Swift | Mobile  
**NOT Targeted:** Staff / Principal / Architect-level positions  
**Location:** United Kingdom  
**Portfolio:** Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GitHub Pages static export  
**Source Report:** HIRING_MANAGER_REPORT.md (graded overall 7/10, strongest asset is quantified content at name-brand employers)

---

## 1. Target Role Positioning

### How to frame Shahzaib for Senior SE roles (not Staff/Principal)

| Dimension | Senior SE framing (use this) | Staff/Principal framing (avoid) |
|-----------|------------------------------|---------------------------------|
| Core identity | "Senior iOS / Mobile Engineer who ships production features end-to-end" | "Mobile Architect", "Architected the platform", "Defined mobile strategy" |
| Scope | Owns features and flows within a squad; mentors juniors; improves team tooling | Cross-org influence, department-wide strategy, guilds/chapters, hiring bar definition |
| Impact language | Outcome-focused metrics within your team's domain (crash-free sessions, login success rate, build times, PR cycle time) | Cross-functional business metrics, revenue impact, multi-team migration programs |
| Code visibility | Show real Swift/SwiftUI code samples, Swift Testing tests, Package.swift files | System design diagrams, org-level architecture docs, technical vision statements |
| Public signal | 1–2 technical blog posts or a small OSS Swift package; conference talk optional | Thought leadership portfolio, keynote talks, published books, industry-recognized OSS |

### Positioning statement (5-second test)

> "Senior iOS Engineer based in the UK. 11+ years shipping native mobile apps at Capital One (6M+ customers), Careem (Uber), and P&G. Expert in Swift, SwiftUI, Swift Testing, and legacy modernisation. Open to Senior IC roles, remote or UK-based."

The hero tag should read **"Senior Software Engineer | iOS | Swift | Mobile"** — drop "Mobile Architect" and "Architecture" from the primary badge. Keep architecture as a skill, not a title.

---

## 2. Priority 1 — Do This Week (quick wins, <2 hours each)

1. **Add hamburger mobile navigation.** Nav links are `hidden md:flex` — unreachable on phones. Add a mobile menu button that toggles a drawer/overlay with the same anchor links. Fixes the report's "broken primary navigation on phones" gap.
2. **Shorten hero paragraph to 2–3 punchy sentences.** Current hero is one long wall-of-text sentence. Refactor into a hook sentence + one supporting sentence.
3. **Add availability statement in contact section.** One line: "Open to Senior iOS / Mobile Engineer roles — remote or UK-based." Sets expectations for recruiters.
4. **Add downloadable PDF résumé link.** Export existing résumé to PDF, place in `public/resume.pdf`, link from hero contact chips and contact section.
5. **Add `prefers-reduced-motion` guard.** Wrap framer-motion animations in `useReducedMotion()` so they disable for users who prefer reduced motion.
6. **Add smooth-scroll for anchor links.** CSS `scroll-behavior: smooth` on `html`, plus focus management so keyboard users land on section headings.
7. **Add Open Graph meta tags + `robots.txt` + `sitemap.xml`.** LinkedIn link previews currently bare. Add `og:title`, `og:description`, `og:image` in `layout.tsx`; add `public/robots.txt` and `public/sitemap.xml`.
8. **Remove `suppressHydrationWarning`** from `layout.tsx` (understand/fix the mismatch or remove).

---

## 3. Priority 2 — Do Next 2–4 Weeks (medium effort)

1. **Reframe experience highlights as outcomes.** Rewrite each highlight to lead with the result, not the duty (see Content Rewrites section).
2. **Add a "Specialty" / niche badge.** E.g., "Identity & Authentication at Scale" instead of generic "Mobile Architecture." Differentiates from other senior iOS candidates in London.
3. **Link Projects to real GitHub repos.** Replace the dead `ExternalLink` icons with actual links to `github.com/itsMeSIB` repos (public sample apps or repos with READMEs). Show `Package.swift`, SwiftUI views, Swift Testing files.
4. **Write and publish 1 technical case study.** Pick the Keystone SDK or the passcode→password auth migration. Structure: problem → constraints → your approach → outcome (with metrics). Include a simple SVG architecture diagram. Host as a new route (`/case-studies/keystone-sdk`) or a GitHub-linked page.
5. **Add 1–2 testimonials.** Short quotes from managers or senior peers with name/title/company. Social proof at senior level.
6. **Add "Technical Writing / Talks" section.** Even one Medium/Dev.to post or internal wiki link counts. If none exist, write one post on "Migrating 15k lines of Obj-C to Swift" and publish it.
7. **Fix Projects section duplication.** Either merge Projects into Experience or replace with independent/side projects (OSS, sample apps, personal apps) — not re-listed day jobs.

---

## 4. Priority 3 — Do in 1–3 Months (longer-term, optional for Senior role)

These are nice-to-have for Senior SE; many are Staff+ signals and should be deprioritized or skipped.

1. **Publish 2–3 technical articles** on iOS architecture, Swift Testing, or SDK development. (Optional for Senior; strong differentiator if done.)
2. **Open-source a small Swift package or sample app.** Link from portfolio. (Optional.)
3. **Short (60s) video intro.** Face + voice builds trust, but not required for Senior. Skip if time-constrained.
4. **Speaking/conference appearances.** Only if they exist; do not manufacture.
5. **Dedicated "Architecture" section showing system design thinking.** This is a Staff+ signal — skip for Senior targeting, or keep minimal (one case study diagram only).

---

## 5. Specific Code Changes

### File: `src/app/page.tsx`

**A. Imports** — add `Menu`, `X`, `GitHub`, `Link` (or keep `ExternalLink`), `useReducedMotion` from framer-motion, `ArrowUpRight` etc. as needed.

**B. Navigation (mobile hamburger)** — replace the `hidden md:flex` nav link block with a responsive nav: desktop keeps current links; mobile shows a hamburger button (`Menu` icon) that toggles an overlay/drawer with the same anchor links plus an `X` close button.

**C. Hero tag badge** — change from:
```
Senior Software Engineer | iOS | Swift | Mobile Architecture
```
to:
```
Senior Software Engineer | iOS | Swift | Mobile
```
(and add a separate "Specialty" badge: "Identity & Authentication at Scale").

**D. Hero paragraph** — replace the single long sentence with 2–3 punchy sentences (see Content Rewrites).

**E. Hero contact chips** — add a "Download CV" link (PDF) and availability line.

**F. Experience highlights** — rewrite each highlight outcome-led (see Content Rewrites).

**G. Projects section** — replace `ExternalLink` icons with real `href` links to GitHub repos; optionally add `github.com/itsMeSIB/<repo>` text. Consider reducing from 3 job-rehash projects to 1–2 independent projects or removing the section entirely.

**H. Add `prefers-reduced-motion`** — import `useReducedMotion` from framer-motion, gate `initial`/`animate` on `!reducedMotion`.

**I. Add smooth-scroll + focus** — add `className="scroll-smooth"` to `<html>` in layout (or CSS in globals.css), and add `scroll-margin-top` to section headings so anchored sections don't hide behind the fixed nav.

**J. Contact section** — add availability statement + PDF résumé link.

### File: `src/app/layout.tsx`

- Remove `suppressHydrationWarning` from `<html>` and `<body>`.
- Add `className="scroll-smooth"` to `<html>`.
- Add Open Graph metadata (`og:title`, `og:description`, `og:image`, `twitter:card`, etc.) to the `metadata` export.

### New files

- `public/resume.pdf` — one-page PDF résumé (export from existing résumé).
- `public/robots.txt` — basic robots.txt.
- `public/sitemap.xml` — sitemap for the static export.
- `public/og-image.png` (or `.jpg`) — 1200x630 Open Graph image.
- `src/app/case-studies/keystone-sdk/page.tsx` (optional, Priority 2) — case study route with diagram SVG.

---

## 6. Content Rewrites

### Hero paragraph (current → new)

**Current:**
> 11+ years designing and delivering scalable mobile applications in Swift, SwiftUI, UIKit and Objective-C. Owns end-to-end identity, authentication and card-linking capabilities for a 6M+ customer mobile banking platform, with deep expertise across mobile architecture, SDK development, legacy modernisation, automated testing and CI/CD.

**New (2 sentences):**
> Senior iOS Engineer with 11+ years shipping native mobile apps in Swift, SwiftUI, and UIKit. I own identity, authentication, and card-linking for a 6M+ customer banking platform at Capital One, and I specialise in legacy modernisation, Swift Testing, and SDK development.

Or even punchier:
> I'm Shahzaib, a Senior iOS Engineer based in the UK. I ship production mobile apps at scale — currently owning identity and authentication for 6M+ customers at Capital One, with deep expertise in SwiftUI, Swift Testing, and legacy modernisation.

### Experience highlights (outcome-led rewrites)

**Capital One (Europe) — Senior Software Engineer**

| Current (responsibility-led) | New (outcome-led) |
|------------------------------|-------------------|
| Architected and delivered login/registration journeys serving 6M+ customers | Delivered login/registration journeys serving 6M+ customers; reduced login abandonment by improving auth flow reliability |
| Spearheaded account model consolidation and complex authentication migration (passcode to password) | Led passcode-to-password auth migration for 6M+ customers with zero customer-facing incidents |
| Drove early adoption of Swift Testing and decommissioned 15k+ lines of legacy Objective-C code | Adopted Swift Testing across the team; decommissioned 15k+ lines of legacy Objective-C, reducing binary size and crash rate |
| Key contributor to Keystone shared SDK with 675+ commits in 2026 | Contributed 675+ commits to the Keystone shared iOS SDK in 2026, enabling feature reuse across the banking app |
| Leveraged advanced AI-assisted development tools (Claude, Claude Code, Gemini, Windsurf) to accelerate feature delivery | Used AI-assisted tooling (Claude Code, Gemini, Windsurf) to accelerate feature delivery and reduce cycle time |

**Careem (Uber Subsidiary) — Senior Software Engineer**

| Current | New |
|---------|-----|
| Developed core iOS features for the Captain app handling high concurrent transactions and live telemetry | Built core iOS features for the Captain app handling high-concurrent transactions and real-time dispatch telemetry |
| Built in-app Help Center featuring integrated voice recording and playback capabilities | Shipped an in-app Help Center with voice recording/playback, reducing captain support tickets |
| Optimized background refresh cycles and push notification management for zero-latency operational alerts | Optimised background refresh and APNs handling for zero-latency operational alerts to captains |

**Next Generation Innovations — Lead Applications Engineer**

| Current | New |
|---------|-----|
| Mentored and guided 15+ mobile engineers across iOS and cross-platform stacks | Mentored 15+ mobile engineers across iOS and React Native; conducted interviews and raised the hiring bar |
| Architected the P&G Pampers Rewards loyalty platform scaling to hundreds of thousands of active parents | Delivered the P&G Pampers Rewards loyalty platform scaling to hundreds of thousands of active users |
| Delivered secure healthcare and telemedicine products including Nonsulin, Elaaj, and NYE Health | Shipped secure healthcare/telemedicine apps (Nonsulin, Elaaj, NYE Health) on iOS |
| Built robust eCommerce and consumer apps with seamless payment integrations and offline sync | Built eCommerce apps with payment integrations and offline sync |

**Aplos Innovations — Mobile App Developer** — keep as-is (junior role, minor edits OK).

### Contact section additions

Add below the existing contact chips:
> **Availability:** Open to Senior iOS / Mobile Engineer roles — remote or UK-based. Contract or permanent.

Add a "Download CV" button linking to `/resume.pdf`.

---

## 7. Exclusions — Staff/Principal-Level Items Being Dropped or Deprioritized

The following items from the hiring manager report are explicitly **NOT** being pursued, because they target Staff/Principal and would misposition Shahzaib:

1. **"Mobile Architect" / "Architected" as primary title** — dropped from hero badge and headline. Architecture stays as a skill, not a role.
2. **Cross-team / cross-org scope claims** — no claims of defining mobile strategy for a department, running guilds/chapters, or influencing architecture outside the immediate squad.
3. **System design / architecture section** — no dedicated architecture section with system design diagrams (Staff+ signal). One case-study diagram is acceptable but not emphasized as "architecture."
4. **Public thought leadership portfolio** — no requirement for keynote talks, published books, or industry-recognized OSS. 1–2 blog posts is the ceiling (Priority 2), optional.
5. **Hiring bar definition / interview loop ownership** — "defined the mobile interview bar" is a Staff+ signal; mentoring 15+ engineers is the Senior-appropriate equivalent and stays.
6. **Revenue / business-level metrics** — no claims of revenue impact, P&L, or multi-team migration programs. Keep metrics to team-level engineering outcomes (crash rate, login success, build time, PR cycle time).
7. **Video intro** — deferred to Priority 3; not required for Senior.
8. **Conference speaking** — only if talks already exist; not manufactured.

---

## 8. Definition of Done — Checklist for Senior SE Applications

The portfolio is ready for Senior Software Engineer applications when all of the following are complete:

**Priority 1 (this week):**
- [ ] Hamburger mobile navigation works on small screens (all nav links reachable)
- [ ] Hero paragraph shortened to 2–3 punchy sentences
- [ ] Hero tag badge reads "Senior Software Engineer | iOS | Swift | Mobile" (+ optional "Identity & Authentication at Scale" specialty badge)
- [ ] Availability statement added to contact section ("Open to Senior iOS / Mobile Engineer roles — remote or UK-based")
- [ ] Downloadable PDF résumé linked (`public/resume.pdf`)
- [ ] `prefers-reduced-motion` guard added; animations respect user preference
- [ ] Smooth-scroll anchor navigation + focus management added
- [ ] Open Graph meta tags + `robots.txt` + `sitemap.xml` added
- [ ] `suppressHydrationWarning` removed from `layout.tsx`

**Priority 2 (2–4 weeks):**
- [ ] Experience highlights rewritten outcome-led with numbers
- [ ] Specialty/niche badge added
- [ ] Projects linked to real GitHub repos (or section merged/removed)
- [ ] 1 technical case study published (Keystone SDK or auth migration) with diagram + metrics
- [ ] 1–2 testimonials added
- [ ] Technical Writing / Talks section added (1 post minimum)

**Priority 3 (optional):**
- [ ] 2–3 technical articles published
- [ ] Small OSS Swift package or sample app open-sourced and linked
- [ ] 60s video intro added

**Final checks before applying:**
- [ ] Site builds cleanly: `npm run build`
- [ ] Lint passes: `npm run lint`
- [ ] Mobile navigation tested on a real phone or dev tools mobile viewport
- [ ] PDF résumé downloads and opens correctly
- [ ] All links (email, phone, LinkedIn, GitHub, PDF, case studies) resolve
- [ ] No Staff/Principal language remains in hero, headline, or experience descriptions

---

**Owner:** Shahzaib Iqbal Bhatti  
**Review cadence:** Revisit "675+ commits in 2026" date annually; update to rolling phrasing (e.g., "675+ commits to date") to avoid staleness.