# Changes Summary — Hero Section Implementation

## Files Changed
- `/Users/shahzaibibhatti/Projects/sib-portfolio/src/app/page.tsx`

## What Each Change Does
1. **Typewriter Component (`TypewriterRole`)**:
   - Implemented a continuous looping typewriter animation component that cycles through the specified roles: `"Senior Software Engineer"`, `"Mobile Developer"`, `"iOS Expert"`, `"Architecture Lead"`.
   - Timing strictly configured per spec: write (1.5s), pause (1s), and remove (0.8s).
   - Provided a fixed-height layout box to prevent reflow or layout shifts during role transitions, and included accessible `sr-only` fallback text for screen readers.

2. **Hero Layout & Split Container**:
   - Designed a responsive grid layout placing the introduction on the left and the custom illustration on the right.
   - Added the static greeting `"Hi, I am Shahzaib I. Bhatti"`.
   - Included the short professional bio: `"Based in Nottingham, UK. I create high-impact mobile applications and have been in this business for over a decade."`

3. **Logo-Styled Buttons & CTAs**:
   - Added logo-styled icon buttons for **GitHub** and **LinkedIn** (`https://github.com/itsMeSIB`, `https://linkedin.com/in/itsMeSIB`) with proper accessibility labels (`aria-label`).
   - Added the **Get in Touch** call-to-action button linking smoothly to the contact section at the bottom.
   - Added a direct **Download CV** button linking to `/resume.pdf`.

4. **Hero Visual Illustration (`HeroIllustration`)**:
   - Created a modern, clean visual component featuring a character/avatar illustration holding an iPhone mockup displaying `"Hello SIB"` on screen.

## Tester Focus Points
- Verify the typewriter animation speed, smooth cycling between roles, and absence of layout shifts.
- Verify responsive layout on mobile vs desktop screens.
- Test button interactions (GitHub, LinkedIn, Get in Touch smooth scroll, and CV download).
- Check reduced-motion behavior (`prefers-reduced-motion` respected).
