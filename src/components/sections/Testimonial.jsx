import { testimonials } from '../../data/testimonials'
import './Testimonial.css'

/**
 * Testimonial — large serif quote section on soft-black bg
 * Displays the first testimonial from testimonials.js.
 */
function Testimonial() {
  const { quote, clientName, clientTitle } = testimonials[0]

  return (
    <section className="testimonial" aria-label="Client testimonial">
      <div className="testimonial__inner">
        {/* Decorative opening mark */}
        <span className="testimonial__mark" aria-hidden="true">&ldquo;</span>

        {/* Quote */}
        <blockquote>
          <p className="testimonial__quote">{quote}</p>
        </blockquote>

        {/* Rule */}
        <hr className="testimonial__rule" aria-hidden="true" />

        {/* Attribution */}
        <footer className="testimonial__attribution">
          <span className="testimonial__name">{clientName}</span>
          {clientTitle && (
            <span className="testimonial__title">{clientTitle}</span>
          )}
        </footer>
      </div>
    </section>
  )
}

export default Testimonial
