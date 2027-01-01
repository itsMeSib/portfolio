## COPY DELIVERABLES

Target role: Senior Software Engineer | iOS | Swift | Mobile (NOT Staff/Principal).
Positioning: "Senior iOS Engineer who ships production features end-to-end."

---

# HERO SECTION COPY (updated per user request)

Target: `src/app/page.tsx` — `HeroSection` component, left content column.

### Hero Greeting (static)
> HI, my name is Shahzaib I. Bhatti

### Animated Title (typewriter)
Visible prefix, static: **I am a**

Role cycle, in order (write → hold → clear, repeat):
1. Sr. iOS Developer
2. Android Developer
3. Sr. Mobile Developer
4. Sr. Software Engineer

Notes for the coder:
- Timing per spec: write 1.5s, pause 1s, remove 0.8s.
- The whole string ("I am a Senior Software Engineer") must not reflow — give the title block a fixed height that fits the longest role, and let the typewriter text sit inside it. Longest string in the cycle is "Sr. Software Engineer" (21 chars), so the line width must fit that; the shorter strings should not shrink the block.
- Screen-reader text: the animated area should expose one stable line — "I am a Sr. Software Engineer" — and the typewriter output should not be announced repeatedly (aria-live off, or aria-hidden on the animated span with a static sr-only equivalent).

### Short Bio (static, single line of copy)
> Based in Nottingham, UK. I create high-impact mobile applications and have been in this business for over a decade. Specialising in end-to-end mobile engineering — building secure, scalable apps serving millions of users.

Mobile specific positioning (no iOS/Swift focus in bio).


### Button Row — Copy
| Button | Label | Destination | Notes |
|---|---|---|---|
| 1 | GitHub | GitHub profile URL | Icon-led; accessible name "GitHub profile" |
| 2 | LinkedIn | LinkedIn profile URL | Icon-led; accessible name "LinkedIn profile" |
| 3 | Get in Touch | Smooth scroll to Contact section (bottom) | Text/outlined CTA, not a logo |

Notes for the coder:
- Copy says "Get in Touch" per the client; the spec's "Let's Talk" is superseded. Use the label "Get in Touch".
- GitHub and LinkedIn should read as icon buttons (client asked for "buttons in form of logos"). Their accessible names must be the service names, not "button" or "link".
- If the client wants text on all three, "Get in Touch" stays; GitHub/LinkedIn remain icon-first for the logo look.

### Right Side — Illustration
Placeholder box, 1:1, centred.

- Illustration brief: character holding a phone; screen reads "Hello SIB" (preferred — ties the portfolio to the name; "Hello World" is the fallback if the brief is literal).
- Alt text: "Illustration of Shahzaib holding a phone showing the text Hello SIB"
- No copy goes on the phone beyond "Hello SIB" — do not stack a second headline there, it will compete with the typewriter.

---

# COPY DELIVERABLES

## 1. Hero Tag Badge
Primary: Senior Software Engineer | iOS | Swift | Mobile
Specialty: Identity & Authentication at Scale

## 2. Hero Paragraph
Senior Software Engineer and iOS Engineer based in the United Kingdom, with 11+ years shipping native mobile apps in Swift, SwiftUI, and UIKit. I own identity, authentication, and card-linking for a 6M+ customer banking platform at Capital One, specialising in legacy modernisation, Swift Testing, and SDK development.

(47 words — under the 60-word cap. SEO keywords covered: iOS, Swift, SwiftUI, Senior Software Engineer, Mobile, United Kingdom, Capital One, Swift Testing.)

## 3. Hero Contact Chips Addition
Availability line: Open to Senior iOS / Mobile Engineer roles — remote or UK-based. Contract or permanent.
Download CV CTA text: Download CV (links to /resume.pdf)

## 4. Contact Section — Availability Statement
Availability: Open to Senior iOS / Mobile Engineer roles — remote or UK-based. Contract or permanent.

## 5. Experience Highlight Rewrites (outcome-led)

**Capital One (Europe) — Senior Software Engineer**
- Delivered login/registration journeys serving 6M+ customers; reduced login abandonment by improving auth flow reliability.
- Led passcode-to-password auth migration for 6M+ customers with zero customer-facing incidents.
- Adopted Swift Testing across the team; decommissioned 15k+ lines of legacy Objective-C, reducing binary size and crash rate.
- Contributed 675+ commits to the Keystone shared iOS SDK in 2026, enabling feature reuse across the banking app.
- Used AI-assisted tooling (Claude Code, Gemini, Windsurf) to accelerate feature delivery and reduce cycle time.

**Careem (Uber Subsidiary) — Senior Software Engineer**
- Built core iOS features for the Captain app handling high-concurrent transactions and real-time dispatch telemetry.
- Shipped an in-app Help Center with voice recording/playback, reducing captain support tickets.
- Optimised background refresh and APNs handling for zero-latency operational alerts to captains.

**Next Generation Innovations — Lead Applications Engineer**
- Mentored 15+ mobile engineers across iOS and React Native; conducted interviews and raised the hiring bar.
- Delivered the P&G Pampers Rewards loyalty platform scaling to hundreds of thousands of active users.
- Shipped secure healthcare/telemedicine apps (Nonsulin, Elaaj, NYE Health) on iOS.
- Built eCommerce apps with payment integrations and offline sync.

**Aplos Innovations — Mobile App Developer** (junior role; light edits only)
- Built native iOS and Android applications from scratch with custom UI components.
- Delivered custom animations and Apache Cordova plugins bridging web views to device hardware.

## 6. Specialty / Niche Badge Text
Identity & Authentication at Scale

## 7. Meta Title & Description (SEO for recruiter searches)
Meta title: Shahzaib Iqbal Bhatti — Senior iOS Engineer | Swift | SwiftUI | United Kingdom
Meta description: Senior Software Engineer specialising in iOS, Swift, and SwiftUI. 11+ years shipping production mobile apps at Capital One (6M+ customers), Careem, and P&G. Expert in Swift Testing, legacy modernisation, and SDK development. Open to Senior roles in the UK or remote.

## 8. Open Graph Tags
og:title: Shahzaib Iqbal Bhatti — Senior iOS Engineer | Swift | Mobile
og:description: Senior Software Engineer based in the United Kingdom. Shipping production iOS apps in Swift and SwiftUI at Capital One (6M+ customers), Careem, and P&G. Open to Senior iOS / Mobile Engineer roles.

---

## OPEN QUESTIONS (copy decisions to confirm)
1. Typewriter first role: "Senior Software Engineer" (recommended, full title) or "Sr. Software Engineer" (client's shorthand from the brief). Do not mix across hero, meta and OG.
2. Fourth role: spec lists "Architecture Lead". Confirm this is accurate and not overstating seniority — if not, substitute a role within the same scope (e.g. "Cross-Platform Developer").
3. "Get in Touch" confirmed in place of the spec's "Let's Talk".
4. GitHub and LinkedIn profile URLs still needed before the buttons can ship.
5. Illustration: "Hello SIB" recommended over "Hello World".
