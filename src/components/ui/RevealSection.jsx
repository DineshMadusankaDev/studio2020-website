import useScrollReveal from '../../hooks/useScrollReveal'

/**
 * RevealSection — IntersectionObserver scroll-reveal wrapper
 *
 * Wraps any section in a div.reveal, triggering a fade-up animation
 * when the element enters the viewport. Direction modifiers map to
 * CSS classes in animations.css (reveal--left, reveal--right, etc.)
 *
 * @param {object}  props
 * @param {React.ReactNode} props.children
 * @param {string}  [props.direction='']   - CSS modifier (left|right|'')
 * @param {number}  [props.threshold]      - Forwarded to useScrollReveal
 * @param {string}  [props.rootMargin]     - Forwarded to useScrollReveal
 */
function RevealSection({ children, direction = '', threshold, rootMargin }) {
  const ref = useScrollReveal({ threshold, rootMargin })
  const mod = direction ? ` reveal--${direction}` : ''
  return (
    <div ref={ref} className={`reveal${mod}`}>
      {children}
    </div>
  )
}

export default RevealSection
