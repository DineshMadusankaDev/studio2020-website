import './SliderArrows.css'

/**
 * SliderArrows — Prev / Next arrow controls for Embla carousels
 *
 * @param {object}   props
 * @param {Function} props.onPrev
 * @param {Function} props.onNext
 * @param {boolean}  [props.prevDisabled=false]
 * @param {boolean}  [props.nextDisabled=false]
 * @param {string}   [props.className]
 */
function SliderArrows({
  onPrev,
  onNext,
  prevDisabled = false,
  nextDisabled = false,
  className = '',
}) {
  return (
    <div className={`slider-arrows ${className}`.trim()} role="group" aria-label="Slider controls">
      {/* Prev */}
      <button
        className="slider-arrow slider-arrow--prev"
        onClick={onPrev}
        disabled={prevDisabled}
        aria-label="Previous slide"
      >
        {/* Left chevron */}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polyline points="15 18 9 12 15 6" />
        </svg>
      </button>

      {/* Next */}
      <button
        className="slider-arrow slider-arrow--next"
        onClick={onNext}
        disabled={nextDisabled}
        aria-label="Next slide"
      >
        {/* Right chevron */}
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polyline points="9 6 15 12 9 18" />
        </svg>
      </button>
    </div>
  )
}

export default SliderArrows
