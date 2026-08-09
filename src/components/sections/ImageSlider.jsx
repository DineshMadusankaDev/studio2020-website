import { useCallback, useEffect, useState, useRef } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import SectionHeading from '../ui/SectionHeading'
import SliderArrows from '../ui/SliderArrows'
import ImageLightbox from '../ui/ImageLightbox'
import { sliderImages } from '../../data/sliderImages'
import './ImageSlider.css'

/**
 * ImageSlider — project photo showcase carousel
 *
 * Navigation: swipe/drag (touch + mouse), arrow buttons, keyboard ←/→
 * Autoplay: 5s interval, pauses on hover/touch, respects prefers-reduced-motion.
 * Lightbox: clicking a slide opens it full-screen.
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

function ImageSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    skipSnaps: false,
    dragFree: false,
  })

  const prefersReducedMotion = useReducedMotion()
  const [selectedIndex, setSelectedIndex] = useState(0)
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(true)

  /* ── Lightbox State ────────────────────────────────────── */
  const [lightboxImage, setLightboxImage] = useState(null)
  const activeTriggerRef = useRef(null)
  const tileRefs = useRef({})

  const openLightbox = useCallback((imageObj, id) => {
    activeTriggerRef.current = tileRefs.current[id] ?? null
    setLightboxImage(imageObj)
  }, [])

  const closeLightbox = useCallback(() => {
    setLightboxImage(null)
  }, [])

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

  /* ── Navigation ────────────────────────────────────────── */
  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev()
  }, [emblaApi])
  
  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext()
  }, [emblaApi])

  const scrollTo = useCallback(
    (index) => emblaApi?.scrollTo(index),
    [emblaApi]
  )

  useEffect(() => {
    const handleKey = (e) => {
      // Don't intercept arrows if lightbox is open
      if (lightboxImage) return
      if (e.key === 'ArrowLeft')  { e.preventDefault(); scrollPrev() }
      if (e.key === 'ArrowRight') { e.preventDefault(); scrollNext() }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [scrollPrev, scrollNext, lightboxImage])

  /* ── Autoplay ──────────────────────────────────────────── */
  const [isInteracting, setIsInteracting] = useState(false)
  
  // Embla pointer events for drag interaction
  useEffect(() => {
    if (!emblaApi) return
    
    let interactionTimeout
    const onPointerDown = () => {
      setIsInteracting(true)
      clearTimeout(interactionTimeout)
    }
    const onPointerUp = () => {
      interactionTimeout = setTimeout(() => setIsInteracting(false), 3000)
    }
    
    emblaApi.on('pointerDown', onPointerDown)
    emblaApi.on('pointerUp', onPointerUp)
    
    return () => {
      emblaApi.off('pointerDown', onPointerDown)
      emblaApi.off('pointerUp', onPointerUp)
      clearTimeout(interactionTimeout)
    }
  }, [emblaApi])

  useEffect(() => {
    // Disable if motion is reduced, user is interacting/hovering, or lightbox is open
    if (!emblaApi || prefersReducedMotion || isInteracting || lightboxImage) return

    const timer = setInterval(() => {
      if (emblaApi.canScrollNext()) {
        emblaApi.scrollNext()
      } else {
        emblaApi.scrollTo(0)
      }
    }, 5000)

    return () => clearInterval(timer)
  }, [emblaApi, prefersReducedMotion, isInteracting, lightboxImage])

  const total = sliderImages.length

  return (
    <>
      <section 
        id="gallery" 
        className="img-slider" 
        aria-label="Project gallery"
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
      >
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
              {sliderImages.map((imageObj, index) => {
                const { id, image, caption, location } = imageObj
                return (
                  <div
                    key={id}
                    className="img-slider__slide"
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`Slide ${index + 1} of ${total}: ${caption}`}
                  >
                    <div className="img-slider__image-wrap">
                      {/* Blurred backdrop image (prevents hard letterboxing) */}
                      <img
                        src={image}
                        alt=""
                        role="presentation"
                        className="img-slider__image-blur"
                        draggable="false"
                      />
                      {/* Main contained image (full color) */}
                      <img
                        src={image}
                        alt={`${caption} — ${location}`}
                        className="img-slider__image"
                        loading={index === 0 ? 'eager' : 'lazy'}
                        draggable="false"
                      />
                      {/* Lightbox trigger button overlay */}
                      <button
                        ref={(el) => { tileRefs.current[id] = el }}
                        className="img-slider__lightbox-trigger"
                        onClick={() => openLightbox(imageObj, id)}
                        aria-label={`View larger image of ${caption}`}
                      />
                    </div>

                    {/* Caption overlay */}
                    <div className="img-slider__caption" aria-hidden="true">
                      <span className="img-slider__caption-title">{caption}</span>
                      <span className="img-slider__caption-location">{location}</span>
                    </div>
                  </div>
                )
              })}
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

      {/* ── Lightbox Overlay ── */}
      <ImageLightbox
        image={lightboxImage}
        onClose={closeLightbox}
        triggerRef={activeTriggerRef}
      />
    </>
  )
}

export default ImageSlider

