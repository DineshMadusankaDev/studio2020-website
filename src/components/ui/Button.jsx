import './Button.css'

/**
 * Button — shared CTA component
 *
 * @param {object}   props
 * @param {React.ReactNode} props.children
 * @param {Function} [props.onClick]
 * @param {'outline'|'ghost'} [props.variant='outline']
 * @param {'button'|'submit'|'reset'} [props.type='button']
 * @param {string}   [props.className]
 */
function Button({
  children,
  onClick,
  variant = 'outline',
  type = 'button',
  className = '',
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`btn btn--${variant} ${className}`.trim()}
    >
      {children}
    </button>
  )
}

export default Button
