import { useEffect, useRef } from 'react'

/**
 * useScrollReveal — IntersectionObserver scroll-reveal hook
 *
 * Adds the `is-visible` class to the ref'd element when it enters
 * the viewport. Pairs with .reveal + .is-visible in animations.css.
 *
 * Respects `prefers-reduced-motion`: if the user has requested reduced
 * motion, the element is marked visible immediately with no animation.
 *
 * @param {IntersectionObserverInit} [options]
 * @param {number}  [options.threshold=0.12]  - Fraction visible before trigger
 * @param {string}  [options.rootMargin='0px 0px -60px 0px'] - Offset from bottom
 * @param {boolean} [options.once=true]        - Unobserve after first trigger
 * @returns {React.RefObject}
 */
function useScrollReveal({
  threshold  = 0.12,
  rootMargin = '0px 0px -60px 0px',
  once       = true,
} = {}) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Respect reduced-motion preference — reveal immediately, no animation
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      el.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            if (once) observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.unobserve(el)
  }, [threshold, rootMargin, once])

  return ref
}

export default useScrollReveal
