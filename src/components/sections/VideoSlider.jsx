import { useCallback, useEffect, useRef, useState } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import SectionHeading from '../ui/SectionHeading'
import SliderArrows from '../ui/SliderArrows'
import { sliderVideos } from '../../data/sliderVideos'
import './VideoSlider.css'

/**
 * VideoSlider — project video showcase carousel
 *
 * Behaviour:
 *   - Videos start paused, showing their poster image.
 *   - A gold play button is centred over the poster; clicking plays inline.
 *   - Switching slides (arrow / dot / swipe) pauses the currently playing video.
 *   - Only one video can ever play at a time.
 *   - Mute/unmute toggle appears only while a video is playing.
 *   - No autoplay, no ambient audio on page load.
 */
function VideoSlider() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    skipSnaps: false,
    dragFree: false,
  })

  const [selectedIndex, setSelectedIndex]   = useState(0)
  const [canScrollPrev, setCanScrollPrev]   = useState(false)
  const [canScrollNext, setCanScrollNext]   = useState(true)

  /* ── Per-slide playing/muted state ─────────────────────── */
  /* playingId: id of the currently playing video (null = none) */
  const [playingId,  setPlayingId]  = useState(null)
  const [mutedId,    setMutedId]    = useState(null)   /* null = muted (default) */

  /* Refs map: id → <video> element */
  const videoRefs = useRef({})

  /* ── Sync Embla state ───────────────────────────────────── */
  const onSelect = useCallback(() => {
    if (!emblaApi) return
    const newIndex = emblaApi.selectedScrollSnap()
    setSelectedIndex(newIndex)
    setCanScrollPrev(emblaApi.canScrollPrev())
    setCanScrollNext(emblaApi.canScrollNext())

    // Pause whichever video was playing when the slide changes
    setPlayingId(prev => {
      if (prev !== null) {
        const el = videoRefs.current[prev]
        if (el) { el.pause(); el.currentTime = 0 }
      }
      return null
    })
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

  /* ── Arrow handlers ─────────────────────────────────────── */
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi])

  /* ── Dot click ──────────────────────────────────────────── */
  const scrollTo = useCallback(
    (index) => emblaApi?.scrollTo(index),
    [emblaApi]
  )

  /* ── Keyboard ←/→ ───────────────────────────────────────── */
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'ArrowLeft')  { e.preventDefault(); scrollPrev() }
      if (e.key === 'ArrowRight') { e.preventDefault(); scrollNext() }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [scrollPrev, scrollNext])

  /* ── Play handler ───────────────────────────────────────── */
  const handlePlay = useCallback((id) => {
    // Pause any other video first
    if (playingId !== null && playingId !== id) {
      const prevEl = videoRefs.current[playingId]
      if (prevEl) { prevEl.pause(); prevEl.currentTime = 0 }
    }

    const el = videoRefs.current[id]
    if (!el) return

    if (el.paused) {
      // Ensure muted state matches UI
      el.muted = (mutedId !== id)
      el.play().catch(() => {/* user gesture required — already inside onClick */})
      setPlayingId(id)
    } else {
      el.pause()
      setPlayingId(null)
    }
  }, [playingId, mutedId])

  /* ── Mute toggle ────────────────────────────────────────── */
  const handleMuteToggle = useCallback((e, id) => {
    e.stopPropagation()
    const el = videoRefs.current[id]
    if (!el) return
    el.muted = !el.muted
    setMutedId(el.muted ? null : id)  /* mutedId holds the UNMUTED video id */
  }, [])

  /* ── Video ended callback ───────────────────────────────── */
  const handleEnded = useCallback((id) => {
    setPlayingId(prev => prev === id ? null : prev)
  }, [])

  const total = sliderVideos.length

  return (
    <section id="videos" className="vid-slider" aria-label="Project video showcase">
      <div className="vid-slider__inner">

        {/* ── Header: Heading + Arrows ── */}
        <div className="vid-slider__header">
          <SectionHeading
            eyebrow="Watch Our Work"
            title="Project Videos"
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
          className="vid-slider__viewport"
          ref={emblaRef}
          role="region"
          aria-label="Project videos carousel"
          tabIndex={0}
          aria-roledescription="carousel"
        >
          <div className="vid-slider__container">
            {sliderVideos.map(({ id, videoSrc, poster, title, location }, index) => {
              const isPlaying = playingId === id
              const isUnmuted = mutedId === id

              return (
                <div
                  key={id}
                  className="vid-slider__slide"
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`Slide ${index + 1} of ${total}: ${title}`}
                >
                  {/* ── 16:9 Video Frame ── */}
                  <div
                    className="vid-slider__frame"
                    onClick={() => handlePlay(id)}
                    role="button"
                    tabIndex={0}
                    aria-label={isPlaying ? `Pause ${title}` : `Play ${title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        handlePlay(id)
                      }
                    }}
                  >
                    {/* Native video element */}
                    <video
                      ref={(el) => { videoRefs.current[id] = el }}
                      className="vid-slider__video"
                      src={videoSrc}
                      poster={poster}
                      muted
                      playsInline
                      preload="none"
                      onEnded={() => handleEnded(id)}
                      draggable="false"
                      aria-label={`${title} — ${location}`}
                    />

                    {/* Play / Pause overlay icon */}
                    <div
                      className={`vid-slider__play-btn${isPlaying ? ' is-playing' : ''}`}
                      aria-hidden="true"
                    >
                      {isPlaying ? (
                        /* Pause icon — two vertical bars */
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <rect x="5" y="3" width="4" height="18" rx="1" />
                          <rect x="15" y="3" width="4" height="18" rx="1" />
                        </svg>
                      ) : (
                        /* Play icon — filled triangle */
                        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                          <polygon points="5,3 19,12 5,21" />
                        </svg>
                      )}
                    </div>

                    {/* Mute / Unmute toggle — visible only while playing */}
                    {isPlaying && (
                      <button
                        className="vid-slider__mute-btn"
                        onClick={(e) => handleMuteToggle(e, id)}
                        aria-label={isUnmuted ? 'Mute video' : 'Unmute video'}
                        aria-pressed={isUnmuted}
                      >
                        {isUnmuted ? (
                          /* Speaker with waves (unmuted) */
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                            <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                          </svg>
                        ) : (
                          /* Speaker with X (muted) */
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
                            <line x1="23" y1="9" x2="17" y2="15" />
                            <line x1="17" y1="9" x2="23" y2="15" />
                          </svg>
                        )}
                      </button>
                    )}

                    {/* Caption overlay */}
                    <div className="vid-slider__caption" aria-hidden="true">
                      <span className="vid-slider__caption-title">{title}</span>
                      <span className="vid-slider__caption-location">{location}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* ── Footer: Dots + Counter ── */}
        <div className="vid-slider__footer">
          {/* Line-dot pagination — identical pattern to ImageSlider */}
          <ul className="vid-slider__dots" role="tablist" aria-label="Slide indicators">
            {sliderVideos.map((_, index) => (
              <li key={index} role="presentation">
                <button
                  className={`vid-slider__dot${index === selectedIndex ? ' is-active' : ''}`}
                  role="tab"
                  aria-selected={index === selectedIndex}
                  aria-label={`Go to slide ${index + 1}`}
                  onClick={() => scrollTo(index)}
                />
              </li>
            ))}
          </ul>

          {/* Slide counter */}
          <span className="vid-slider__counter" aria-live="polite" aria-atomic="true">
            <strong>{String(selectedIndex + 1).padStart(2, '0')}</strong>
            {' / '}
            {String(total).padStart(2, '0')}
          </span>
        </div>

      </div>
    </section>
  )
}

export default VideoSlider

