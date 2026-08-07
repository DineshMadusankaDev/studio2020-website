# Coding Rules — Studio 2020 Website

- Stack: React + Vite, plain JavaScript (.jsx), CSS custom properties.
  NO TypeScript, NO Tailwind, NO Framer Motion for this project.
- Mobile-first: write base styles for mobile, then min-width media queries up.
- All colors/fonts/spacing MUST come from src/styles/variables.css — never hardcode.
- Gold accent color must never exceed ~5-8% of visual area in any section —
  restricted to buttons, hover underlines, dividers, small icons, numbered
  labels, CTA outlines only.
- Images/videos: always real, full color. Never apply grayscale/desaturation filters.
- Reusable components only — extract to src/components/ui/ when a pattern repeats.
- SEO: semantic HTML5, meta tags, alt text on all images.
- Accessibility: keyboard-navigable sliders, sufficient color contrast, focus states.
- Error handling + validation required on the contact form before WhatsApp redirect.
- No unwanted new dependencies — check ARCHITECTURE.md before installing anything.
- Every feature must pass npm run lint and npm run build before being marked done.