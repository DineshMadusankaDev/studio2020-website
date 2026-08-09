import { useState, useEffect } from 'react'
import Button from '../ui/Button'
import './Hero.css'

/**
 * Hero — full-viewport opening section
 *
 * Background: looping video (/videos/hero/hero-bg.mp4)
 *   • autoplay / muted / loop / playsInline — silent ambient loop
 *   • object-fit: cover fills the full viewport exactly
 *
 * Fallback priority:
 *   1. prefers-reduced-motion → static image only (no video rendered)
 *   2. Video load/decode error  → onError swaps to static image
 *   3. Normal             → video plays; image hidden behind it
 *
 * Static fallback image: /images/hero/hero-bg.jpg
 *
 * PERFORMANCE NOTE (for client):
 *   Please provide a compressed, web-optimised video:
 *   • Format: MP4 (H.264 baseline), optionally + WebM (VP9) for Firefox
 *   • Duration: 10-15 second seamless loop
 *   • Target file size: under 6 MB (ideally 3-5 MB)
 *   • Resolution: 1920×1080 or 1280×720 is sufficient for a blurred bg
 *   Tools: HandBrake (free) or ffmpeg:
 *     ffmpeg -i original.mp4 -vcodec libx264 -crf 28 -preset slow
 *            -movflags +faststart -vf "scale=1280:-2" hero-bg.mp4
 *
 * RULE: No filter on video/image — must stay full real colour.
 */

/**
 * Simple hook to read the prefers-reduced-motion media query.
 * Returns true if the user has requested reduced motion.
 */
function useReducedMotion() {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}

function Hero() {
  const prefersReducedMotion = useReducedMotion()

  /* videoError: true when browser fails to load / play the video */
  const [videoError, setVideoError] = useState(false)

  /* Show the static image when: user prefers reduced motion OR video failed */
  const showStaticImage = prefersReducedMotion || videoError

  const handleCTAClick = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className="hero" aria-label="Hero — Studio 2020 Architects">

      {/* ── Background media ──
          Video plays when motion is OK and video loads successfully.
          Static image is shown when reduced-motion is set or video errors. */}

      {/* Static fallback image — always in DOM, sits behind video.
          When showStaticImage is true, it becomes the visible background. */}
      <img
        src="/images/hero/hero-bg.jpg"
        alt="Luxury architectural interior by Studio 2020 Architects"
        className={`hero__bg hero__bg--image${showStaticImage ? ' is-visible' : ''}`}
        loading="eager"
        fetchPriority="high"
        draggable="false"
      />

      {/* Autoplay video — only rendered when motion is acceptable */}
      {!prefersReducedMotion && (
        <video
          className={`hero__bg hero__bg--video${videoError ? ' is-hidden' : ''}`}
          src="/videos/hero/hero-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          aria-hidden="true"         /* decorative — no audio/content for AT */
          tabIndex={-1}
          draggable="false"
          onError={() => setVideoError(true)}
        >
          {/* WebM source for Firefox / older browsers that prefer VP9 */}
          <source src="/videos/hero/hero-bg.webm" type="video/webm" />
          {/* MP4 fallback (already set via `src` on the video element) */}
        </video>
      )}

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

