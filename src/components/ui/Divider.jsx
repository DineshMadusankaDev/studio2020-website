import './Divider.css'

/**
 * Divider — thin 1px horizontal rule
 *
 * @param {object} props
 * @param {'gold'|'grey'} [props.variant='grey']
 * @param {string} [props.className]
 */
function Divider({ variant = 'grey', className = '' }) {
  return (
    <hr
      className={`divider divider--${variant} ${className}`.trim()}
      aria-hidden="true"
    />
  )
}

export default Divider
