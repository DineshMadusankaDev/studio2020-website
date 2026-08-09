import { useState, useEffect, useRef } from 'react'
import './ScrollProgressBar.css'

/**
 * ScrollProgressBar — gold fill bar fixed at the bottom of the viewport.
 *
 * Calculates scroll progress as:
 *   progress = scrollTop / (scrollHeight - clientHeight) * 100
 *
 * Uses requestAnimationFrame for smooth, paint-synced updates.
 * Respects prefers-reduced-motion by skipping the update loop
 * and leaving the bar hidden (progress stays at 0).
 *
 * No npm dependencies — plain React state + scroll listener.
 */
function ScrollProgressBar() {
  const [progress, setProgress] = useState(0)
  const rafId = useRef(null)
  const ticking = useRef(false)

  useEffect(() => {
    /* Respect reduced-motion preference */
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const updateProgress = () => {
      const scrollTop    = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop
      const scrollHeight = Math.max(
        document.body.scrollHeight, document.documentElement.scrollHeight,
        document.body.offsetHeight, document.documentElement.offsetHeight,
        document.body.clientHeight, document.documentElement.clientHeight
      )
      const clientHeight = document.documentElement.clientHeight || window.innerHeight
      const scrollable   = scrollHeight - clientHeight

      if (scrollable <= 0) {
        setProgress(0)
      } else {
        const pct = Math.min(100, Math.max(0, (scrollTop / scrollable) * 100))
        setProgress(pct)
      }

      ticking.current = false
    }

    const onScroll = () => {
      if (!ticking.current) {
        /* Schedule update on next animation frame — avoids repeated
           layout reads during the same frame                        */
        rafId.current = requestAnimationFrame(updateProgress)
        ticking.current = true
      }
    }

    /* Initial read in case the page loads mid-scroll (e.g. browser restore) */
    updateProgress()

    window.addEventListener('scroll', onScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', onScroll)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [])

  return (
    <div
      className="scroll-progress"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuenow={Math.round(progress)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="scroll-progress__fill"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

export default ScrollProgressBar
