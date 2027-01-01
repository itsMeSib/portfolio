# Copy Spec: Block-Style Scroll Redesign

## Diagnosis: Situation A
Blank brief with new aesthetic direction. Build from the planner's spec and the requested color palette. No existing copy needs removal — preserve all existing text, restyle via CSS/Tailwind.

## No AI Tells
- No contrast reveals
- No negation lists
- No trailing pile-ons
- No stock openers ("In today's fast-paced world", etc.)
- No em dashes in short copy (hero badge/subhead)
- No exclamation points
- No marketing buzzwords without substance ("robust", "seamless", "synergistic", etc.)

## Text to Preserve (restyle only, no content changes)
- Hero paragraph: "I design and deliver production-grade native mobile apps at scale. Specialising in iOS, Swift, SwiftUI, and UIKit — with deep expertise in legacy modernisation, automated testing, SDK development, and high-performance mobile architecture."
- Availability: "Open to Senior iOS / Mobile Engineer roles — remote or UK-based, contract or permanent."
- All experience descriptions and highlights as currently written — only restyle via Tailwind classes, no text changes
- All project descriptions — only restyle via Tailwind classes
- Education and awards text — no changes

## Text to Create (new blocks if needed)
- None — preserve all existing copy, restyle only

## Edge Cases
1. **Cyan removal**: All existing `cyan-*` Tailwind classes must be replaced with the new palette (`warm-white`, `charcoal`, `sage-green`). Search entire `page.tsx` and `layout.tsx` for `cyan` and replace with palette names.
2. **Hero badge**: Currently "Senior Software Engineer — iOS & Mobile". Must be restyled with new colors but keep text content.
3. **Skills tags**: Currently items like "Swift Testing", "Keystone Shared SDK". Keep text, replace `Keystone` → `Shared SDK` per earlier decision, restyle colors.
4. **Metrics**: "6M+ Active Customers • 675+ SDK Commits • 15k+ Lines Legacy Code Modernised" — keep as-is in projects, ensure hero chip "6M+ Customers Served" is restyled.
5. **No new copy needed** — this is a restyle, not a rewrite. All existing copy is preserved.

## OPEN QUESTIONS
1. Hero badge text: Keep "Senior Software Engineer — iOS & Mobile" or change? The planner left this open — user should decide.
2. Scroll snap: `mandatory` vs `proximity`? Planner recommends `mandatory` for clean block transitions.
3. How much of existing Framer Motion variants should be preserved vs replaced with subtle scroll-driven effects?
4. Fixed navigation bar: Keep restyled, make semi-transparent, or remove for block scroll?

Per user direction: preserve all existing copy, restyle visual presentation only.