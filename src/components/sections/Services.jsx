import { useState, useCallback, useRef } from 'react'
import SectionHeading from '../ui/SectionHeading'
import ServiceModal from '../ui/ServiceModal'
import { services } from '../../data/services'
import './Services.css'

/**
 * Services — 12-service image-card grid with modal detail popup
 *
 * Interaction:
 *   - Grid shows image + title + gold arrow for each service.
 *   - Clicking any tile opens ServiceModal with that service's full data.
 *   - Only one modal at a time; controlled via `activeService` state.
 *   - Focus moves to modal close button on open, returns to tile on close.
 *
 * Data source: src/data/services.js
 * Grid: 4col (≥1024px) → 2col (≥520px) → 1col (<520px)
 */
function Services() {
  /* Active service object, or null when no modal is open */
  const [activeService, setActiveService] = useState(null)

  /* Ref to whichever tile button triggered the modal open — focus returns here on close */
  const activeTriggerRef = useRef(null)

  /* Per-tile button refs: id → ref object */
  const tileRefs = useRef({})

  const openModal = useCallback((service, id) => {
    activeTriggerRef.current = tileRefs.current[id] ?? null
    setActiveService(service)
  }, [])

  const closeModal = useCallback(() => {
    setActiveService(null)
  }, [])

  return (
    <>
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

          {/* Image-card grid */}
          <ul className="services__grid" role="list">
            {services.map((service) => {
              const { id, title, image } = service

              return (
                <li key={id} className="services__item">
                  <button
                    ref={(el) => { tileRefs.current[id] = el }}
                    className="services__tile"
                    onClick={() => openModal(service, id)}
                    aria-label={`Learn more about ${title}`}
                  >
                    {/* ── Image ── */}
                    <div className="services__tile-image-wrap" aria-hidden="true">
                      <img
                        src={image}
                        alt=""
                        className="services__tile-image"
                        loading="lazy"
                        draggable="false"
                      />
                    </div>

                    {/* ── Title row ── */}
                    <div className="services__tile-footer">
                      <h3 className="services__tile-title">{title}</h3>
                      {/* Gold arrow → */}
                      <span className="services__tile-arrow" aria-hidden="true">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <line x1="5" y1="12" x2="19" y2="12" />
                          <polyline points="13 6 19 12 13 18" />
                        </svg>
                      </span>
                    </div>

                    {/* Hairline bottom divider */}
                    <div className="services__tile-divider" aria-hidden="true" />
                  </button>
                </li>
              )
            })}
          </ul>

        </div>
      </section>

      {/* Modal — rendered outside the section so it's a true overlay */}
      <ServiceModal
        service={activeService}
        onClose={closeModal}
        triggerRef={activeTriggerRef}
      />
    </>
  )
}

export default Services
