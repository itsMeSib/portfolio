# Hero/Top Section Implementation Spec

## Goals
Refine the website hero section to provide a modern, engaging introduction for a Senior Software Engineer. The section must feature a dynamic typewriter effect for role titles, a brief professional summary, quick-access social buttons (GitHub, LinkedIn, Contact), and a visual placeholder for a custom illustration.

## Component Architecture
- **Location**: `src/app/page.tsx`
- **New Component**: `HeroSection` (extract from `Home` in `page.tsx` for cleaner structure)
- **Dependencies**:
  - `framer-motion`: For the typewriter animation, fade-ins, and button hover states.
  - `lucide-react`: For icons.

## Detailed Layout
- **Container**: Split layout (flexbox/grid) for responsiveness (stacked on mobile, side-by-side on desktop).
- **Left Side (Content)**:
  - **Greeting**: "Hi, I am Shahzaib I. Bhatti"
  - **Animated Title**: "I am a [Typewriter Animation]"
    - Roles to cycle: "Senior Software Engineer", "Mobile Developer", "iOS Expert", "Architecture Lead".
    - Typewriter timing: write 1.5s, pause 1s, remove 0.8s, continuous loop.
  - **Short Bio**: "Based in Nottingham, UK. I create high-impact mobile applications and have been in this business for over a decade."
  - **Buttons (Logo-styled)**:
    - GitHub (Link to profile)
    - LinkedIn (Link to profile)
    - Get in Touch (Smooth scroll to Contact section at bottom)
- **Right Side (Visual)**:
  - **Illustration**: Placeholder box with aspect ratio 1:1, centered.
  - **Description**: An illustration of a character holding an iPhone with "Hello World" or "Hello SIB" on the screen.

## Animation Specs
- **Typewriter Effect**: Continuous loop.
  - `write`: 1.5s
  - `pause`: 1s
  - `remove`: 0.8s
- **Entrance Animation**: Fade-in and slight slide-up for content elements on initial page load.

## Copy Deliverables (Hero Section)
See `COPY_DELIVERABLES.md` for full copy inventory.

### Hero Copy Summary
| Element | Copy |
|---|---|
| Greeting | Hi, I am Shahzaib I. Bhatti |
| Animated title prefix | I am a |
| Typewriter roles | Senior Software Engineer, Mobile Developer, iOS Expert, Architecture Lead |
| Short bio | Based in Nottingham, UK. I create high-impact mobile applications and have been in this business for over a decade. |
| Button 1 | GitHub (profile link) |
| Button 2 | LinkedIn (profile link) |
| Button 3 | Get in Touch (smooth scroll to Contact) |
| Illustration alt text | Character holding an iPhone displaying "Hello SIB" |

## Files to Modify
- `/Users/shahzaibibhatti/Projects/sib-portfolio/src/app/page.tsx`

## Edge Cases
- **Reduce Motion**: Ensure animations respect `prefers-reduced-motion`.
- **Text Wrapping**: Ensure the animated title does not cause layout shifts (provide fixed height for the container).
- **Responsive Design**: Ensure mobile layout remains clean and readable.

## Open Questions
- Should the "Typewriter" component be a shared utility component for reusability? (Recommended for clean code).
- Confirm the exact list of roles for the typewriter animation cycle.
- Final styling for logo-buttons (is there a specific set of design system colors for these icons?).
- Confirm GitHub and LinkedIn profile URLs for button links.
