import SectionHeading from '../ui/SectionHeading'
import { services } from '../../data/services'
import './Services.css'

/**
 * Services — 12-service compact grid
 *
 * Data source: src/data/services.js
 * Grid: 4col (≥1024px) → 3col (≥768px) → 2col (≥520px) → 1col (<520px)
 */
function Services() {
  return (
    <section id="services" className="services" aria-labelledby="services-heading">
      <div className="services__inner">

        {/* Section heading */}
        <div className="services__heading">
          <SectionHeading
            eyebrow="What We Do"
            title="Services"
            align="left"
          />
        </div>

        {/* Service grid */}
        <ul className="services__grid" role="list">
          {services.map(({ id, title, description }) => {
            /* Zero-pad number: 1 → "01", 12 → "12" */
            const num = String(id).padStart(2, '0')

            return (
              <li key={id} className="services__item">
                <span className="services__number" aria-hidden="true">
                  {num}
                </span>
                <h3 className="services__title">{title}</h3>
                <p className="services__desc">{description}</p>
              </li>
            )
          })}
        </ul>

      </div>
    </section>
  )
}

export default Services
