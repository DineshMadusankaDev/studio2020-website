import { useCallback, useEffect, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import SectionHeading from '../ui/SectionHeading'
import SliderArrows from '../ui/SliderArrows'
import { sliderImages } from '../../data/sliderImages'
import './ImageSlider.css'

/**
 * ImageSlider — project photo showcase carousel
 *
 * Navigation: swipe/drag (touch + mouse), arrow buttons, keyboard ←/→
 * Autoplay: deliberately OFF — user-controlled only.
 * Images: full real colour, filter:none enforced via CSS.
 */
function ImageSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    skipSnaps: false,
    dragFree: false,
  })

  const [selectedIndex, setSelectedIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  /* ── Sync state with Embla ─────────────────────────────── */
  const onSelect = useCallback(() => {
    if (!emblaApi) return
    setSelectedIndex(emblaApi.selectedScrollSnap())
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
    emblaApi.on('reInit', onSelect)
    return () => {
      emblaApi.off('select', onSelect)
      emblaApi.off('reInit', onSelect)
    }
  }, [emblaApi, onSelect])

  /* ── Arrow handlers ────────────────────────────────────── */
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  /* ── Dot click ─────────────────────────────────────────── */
  const scrollTo = useCallback(
    (index) => emblaApi?.scrollTo(index),
    [emblaApi]
  )

  /* ── Keyboard navigation (←/→ arrow keys) ──────────────── */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); scrollPrev() }
      if (e.key === 'ArrowRight') { e.preventDefault(); scrollNext() }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [scrollPrev, scrollNext])

  const total = sliderImages.length

  return (
    <section id="gallery" className="img-slider" aria-label="Project gallery">
      <div className="img-slider__inner">

        {/* ── Header: Heading + Arrows ── */}
        <div className="img-slider__header">
          <SectionHeading
            eyebrow="Selected Projects"
            title="Gallery"
            align="left"
          />
          <SliderArrows
            onPrev={scrollPrev}
            onNext={scrollNext}
            prevDisabled={!canScrollPrev}
            nextDisabled={!canScrollNext}
          />
        </div>

        {/* ── Embla Viewport ── */}
        <div
          className="img-slider__viewport"
          ref={emblaRef}
          role="region"
          aria-label="Project photos carousel"
          tabIndex={0}
          aria-roledescription="carousel"
        >
          <div className="img-slider__container">
            {sliderImages.map(({ id, image, caption, location }, index) => (
              <div
                key={id}
                className="img-slider__slide"
                role="group"
                aria-roledescription="slide"
                aria-label={`Slide ${index + 1} of ${total}: ${caption}`}
              >
                {/* Full-colour image */}
                <img
                  src={image}
                  alt={`${caption} — ${location}`}
                  className="img-slider__image"
                  loading={index === 0 ? 'eager' : 'lazy'}
                  draggable="false"
                />

                {/* Caption overlay */}
                <div className="img-slider__caption" aria-hidden="true">
                  <span className="img-slider__caption-title">{caption}</span>
                  <span className="img-slider__caption-location">{location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Footer: Dots + Counter ── */}
        <div className="img-slider__footer">
          {/* Line-dot pagination */}
          <ul className="img-slider__dots" role="tablist" aria-label="Slide indicators">
            {sliderImages.map((_, index) => (
              <li key={index} role="presentation">
                <button
                  className={`img-slider__dot${index === selectedIndex ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={index === selectedIndex}
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => scrollTo(index)}
                />
              </li>
            ))}
          </ul>

          {/* Slide counter */}
          <span className="img-slider__counter" aria-live="polite" aria-atomic="true">
            <strong>{String(selectedIndex + 1).padStart(2, '0')}</strong>
            {' / '}
            {String(total).padStart(2, '0')}
          </span>
        </div>

      </div>
    </section>
  )
}

export default ImageSlider
