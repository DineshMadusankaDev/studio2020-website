import SectionHeading from '../ui/SectionHeading'
import './About.css'

/**
 * About — philosophy + principal credentials section
 *
 * Image placeholder: /images/about/about-studio.jpg
 * Replace with real client photo when assets are delivered.
 * RULE: No grayscale/desaturation filter on the image.
 */
function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="about__inner">

        {/* ── Image Column ── */}
        <div className="about__image-wrap">
          <img
            src="/images/about/about-studio.jpg"
            alt="Suraj Ramanayake, Principal Architect at Studio 2020, reviewing project drawings"
            className="about__image"
            loading="lazy"
          />

          {/* Floating credential badge */}
          <div className="about__badge" aria-label="Principal architect credentials">
            <span className="about__badge-name">Suraj Ramanayake</span>
            <span className="about__badge-cred">B.Arch Hons · AIA-SL</span>
            <span className="about__badge-cred">University of Moratuwa</span>
          </div>
        </div>

        {/* ── Text Column ── */}
        <div className="about__text-col">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Architecture is the art of shaping how life is lived."
            align="left"
          />

          <div className="about__body">
            <p className="about__para about__para--lead">
              At Studio 2020, we believe the built environment has a quiet
              power — the ability to elevate the everyday. Every project
              begins not with form, but with a deep understanding of how
              people move, rest, gather, and feel within a space.
            </p>
            <p className="about__para">
              Led by chartered architect Suraj Ramanayake, our studio brings
              together rigorous technical expertise with an editorial eye for
              detail. From concept sketches to construction administration,
              we remain present at every stage — ensuring the built result
              honours the original vision.
            </p>
            <p className="about__para">
              Our portfolio spans private residences, award-recognised
              hospitality projects including DAMAC Resort and Veligandu
              Resort in the Maldives, and commercial developments across
              Sri Lanka. Quiet luxury, considered always.
            </p>
          </div>

          {/* Stats row */}
          <div className="about__stats" aria-label="Studio credentials">
            <div className="about__stat">
              <span className="about__stat-number">12+</span>
              <span className="about__stat-label">Years Experience</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">80+</span>
              <span className="about__stat-label">Projects Completed</span>
            </div>
            <div className="about__stat">
              <span className="about__stat-number">3</span>
              <span className="about__stat-label">Countries</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default About
