import './SectionHeading.css'

/**
 * SectionHeading — eyebrow label + serif section title
 *
 * @param {object}  props
 * @param {string}  props.eyebrow   - Short uppercase label (e.g. "Our Services")
 * @param {string}  props.title     - Main section heading text
 * @param {'left'|'center'} [props.align='left']
 */
function SectionHeading({ eyebrow, title, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      {eyebrow && (
        <span className="section-heading__eyebrow">{eyebrow}</span>
      )}
      <hr className="section-heading__rule" aria-hidden="true" />
      <h2 className="section-heading__title">{title}</h2>
    </div>
  )
}

export default SectionHeading
