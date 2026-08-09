import { useEffect, useState, useRef } from 'react'
import './IntroLoader.css'

/**
 * IntroLoader — Brand preloader animation
 *
 * Sequence:
 * 1. Soft-black overlay
 * 2. "STUDIO" fades/slides in
 * 3. "2020" in gold fades/slides in
 * 4. Overlay fades out and scales down slightly
 * 5. Overlay is removed from DOM and scroll restored
 *
 * Plays exactly once per session.
 * Respects prefers-reduced-motion.
 * Fail-safe wrapper ensures it won't blank the site on JS error.
 */
export default function IntroLoader() {
  const [stage, setStage] = useState(() => {
    try {
      // Skip if already played this session
      if (sessionStorage.getItem('studio2020_intro_played') === 'true') {
        return 6
      }
      // Skip if reduced motion is requested by OS
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return 6
      }
    } catch (e) {
      // Ignore SSR or strict security wrapper errors
    }
    return 0 // 0: init, 1: STUDIO, 2: 2020, 3: shrink text, 4: arch rise, 5: fade out, 6: unmounted
  })

  // Store the initial stage in a ref so we can check it in the effect
  // without adding 'stage' to the dependency array and causing re-runs.
  const initialStageRef = useRef(stage)

  useEffect(() => {
    // If initialized into stage 6 (already played), do nothing.
    if (initialStageRef.current === 6) return

    // Lock scroll during intro
    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    // Timing sequence
    // t=100ms: "STUDIO" appears
    const t1 = setTimeout(() => setStage(1), 100)
    
    // t=500ms: "2020" appears
    const t2 = setTimeout(() => setStage(2), 500)
    
    // t=1500ms: Text shrinks and fades
    const t3 = setTimeout(() => setStage(3), 1500)
    
    // t=1700ms: Gold arch starts rising
    const t4 = setTimeout(() => setStage(4), 1700)
    
    // t=2400ms: Entire overlay fades out
    const t5 = setTimeout(() => setStage(5), 2400)
    
    // t=3000ms: Remove from DOM, restore scroll, mark as played
    const t6 = setTimeout(() => {
      setStage(6)
      document.body.style.overflow = ''
      try {
        sessionStorage.setItem('studio2020_intro_played', 'true')
      } catch (e) {
        // fail silently: storage access denied
      }
    }, 3000)

    // Hard Failsafe: Force dismissal after 4 seconds regardless of any other logic
    const failsafe = setTimeout(() => {
      setStage(6)
      document.body.style.overflow = ''
      try {
        sessionStorage.setItem('studio2020_intro_played', 'true')
      } catch (e) {
        // fail silently: storage access denied
      }
    }, 4000)

    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
      clearTimeout(t3)
      clearTimeout(t4)
      clearTimeout(t5)
      clearTimeout(t6)
      clearTimeout(failsafe)
      document.body.style.overflow = originalOverflow
    }
  }, []) // EMPTY DEPENDENCY ARRAY: Run exactly once on mount to prevent infinite render loops

  // Unmounted state
  if (stage === 6) return null

  return (
    <div className={`intro-loader ${stage === 5 ? 'is-fading' : ''}`} aria-hidden="true">
      <div className={`intro-loader__content ${stage >= 3 ? 'is-shrinking' : ''}`}>
        <span className={`intro-loader__word intro-loader__word--1 ${stage >= 1 ? 'is-visible' : ''}`}>
          STUDIO
        </span>
        <span className={`intro-loader__word intro-loader__word--2 ${stage >= 2 ? 'is-visible' : ''}`}>
          2020
        </span>
      </div>
      <div className={`intro-loader__arch ${stage >= 4 ? 'is-rising' : ''}`} />
    </div>
  )
}
