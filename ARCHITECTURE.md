# Architecture — Studio 2020 Website

## Stack
React + Vite, plain JavaScript (.jsx), CSS custom properties.
NO TypeScript, NO Tailwind, NO Framer Motion.
Carousel library: embla-carousel-react (for Image Slider + Video Slider)

## Design System (STRICT — apply to every component)
- Color ratio: 90-95% black/white (soft charcoal ~#111111, soft off-white —
  NOT pure #000000/#FFFFFF), 5-8% gold accent
- Gold usage: ONLY buttons, hover underlines, dividers, small icons,
  numbered labels, CTA outlines. NEVER large fills/backgrounds.
- Images/videos: always real full color, never grayscale-filtered
- Typography: serif headings + sans-serif body
- Tone: quiet luxury, editorial, minimal

## Section → Component Map
1. Header (layout) — sticky, transparent → solid on scroll
2. MobileMenu (layout) — full-screen overlay nav
3. Hero (section) — real-color image/video bg, headline, CTA
4. About (section) — two-column, real image + philosophy text
5. Services (section) — 12 services, compact grid layout
6. StudioExperience (section) — 6-step client journey timeline (display only)
7. ImageSlider (section) — real project photos, swipeable
8. VideoSlider (section) — real project videos, tap-to-play
9. Testimonial (section) — large serif quote
10. ContactForm (section) — WhatsApp auto-message logic
11. Footer (layout) — contact, social, nav
UI: Button, SectionHeading, Divider, SliderArrows (shared components)

## Folder Structure
studio2020-website/
├── public/
│   ├── images/{hero,about,slider,icons}/
│   └── videos/slider/
├── src/
│   ├── components/{layout,sections,ui}/
│   ├── data/ (services.js, sliderImages.js, sliderVideos.js,
│   │          testimonials.js, experienceSteps.js)
│   ├── hooks/useScrollReveal.js
│   ├── styles/{variables.css, globals.css, animations.css}
│   ├── utils/whatsapp.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
└── package.json