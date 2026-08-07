import SectionHeading from '../ui/SectionHeading'
import Button from '../ui/Button'
import { experienceSteps } from '../../data/experienceSteps'
import './StudioExperience.css'

/**
 * StudioExperience — 6-step client journey timeline
 *
 * DISPLAY CONTENT ONLY. This component renders informational editorial
 * content describing Studio2020's business process. No backend services,
 * AI endpoints, payment processors, auth systems, or API calls are
 * connected here or anywhere in this component tree.
 *
 * Desktop: horizontal timeline, odd steps above / even steps below the rail.
 * Mobile : vertical timeline, circles left / text right.
 */
function StudioExperience() {
  const handleCTAClick = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="process"
      className="experience"
      aria-labelledby="experience-heading"
    >
      <div className="experience__inner">

        {/* Section Heading — on dark bg, CSS overrides title to white */}
        <div className="experience__heading">
          <SectionHeading
            eyebrow="How It Works"
            title="The Studio2020 Experience"
            align="center"
          />
        </div>

        {/* Timeline track */}
        <ol className="experience__track" role="list" aria-label="Studio2020 client process">
          {experienceSteps.map(({ id, title, description }) => {
            const num = String(id).padStart(2, '0')
            /* Odd-indexed steps (1,3,5) render text ABOVE the circle on desktop */
            const isAbove = id % 2 !== 0

            return (
              <li
                key={id}
                className={`experience__step${isAbove ? ' experience__step--above' : ''}`}
              >
                {/* Circle node */}
                <div
                  className="experience__circle"
                  aria-hidden="true"
                >
                  <span className="experience__circle-num">{num}</span>
                </div>

                {/* Text block */}
                <div className="experience__step-text">
                  <h3 className="experience__step-title">{title}</h3>
                  <p className="experience__step-desc">{description}</p>
                </div>
              </li>
            )
          })}
        </ol>

        {/* CTA */}
        <div className="experience__cta">
          <Button variant="outline" onClick={handleCTAClick}>
            Start Your Project
          </Button>
        </div>

      </div>
    </section>
  )
}

export default StudioExperience
