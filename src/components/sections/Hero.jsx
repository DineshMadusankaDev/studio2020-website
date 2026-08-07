import Button from '../ui/Button'
import './Hero.css'

/**
 * Hero — full-viewport opening section
 *
 * Background image path: /images/hero/hero-bg.jpg
 * Replace with the real client photo when assets are delivered.
 * RULE: No grayscale filter — image must remain full real color.
 */
function Hero() {
  const handleCTAClick = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero" aria-label="Hero — Studio 2020 Architects">
      {/* ── Full-bleed background image (real color, no filter) ── */}
      <img
        src="/images/hero/hero-bg.jpg"
        alt="Luxury architectural interior by Studio 2020 Architects"
        className="hero__bg"
        loading="eager"
        fetchpriority="high"
        draggable="false"
      />

      {/* ── Content ── */}
      <div className="hero__content">
        {/* Eyebrow */}
        <span className="hero__eyebrow" aria-hidden="true">
          <span className="hero__eyebrow-line" />
          Chartered Architects · Est. 2020
        </span>

        {/* Headline — h1, single per page for SEO */}
        <h1 className="hero__headline">
          Timeless Spaces.{' '}
          <em>Considered Living.</em>
        </h1>

        {/* Subheading */}
        <p className="hero__sub">
          Architecture and interior design crafted for those who believe
          a space should move you — residences, hospitality, and commercial
          environments across Sri Lanka and the Maldives.
        </p>

        {/* CTA */}
        <div className="hero__cta-wrap">
          <Button variant="outline" onClick={handleCTAClick}>
            Begin Your Project
          </Button>
        </div>
      </div>

      {/* ── Scroll indicator ── */}
      <div className="hero__scroll" aria-hidden="true">
        <span className="hero__scroll-label">Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  )
}

export default Hero
