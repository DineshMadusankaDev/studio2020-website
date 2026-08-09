import './MobileMenu.css'

/**
 * MobileMenu — full-screen nav overlay
 *
 * @param {object}   props
 * @param {boolean}  props.isOpen
 * @param {Array}    props.links        - [{label, href}]
 * @param {string}   props.activeLink
 * @param {Function} props.onLinkClick  - (href) => void
 * @param {Function} props.onClose
 */
function MobileMenu({ isOpen, links, activeLink, onLinkClick, onClose }) {
  return (
    <div
      id="mobile-menu"
      className={`mobile-menu${isOpen ? ' is-open' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
    >
      {/* Logo */}
      <a href="#hero" className="mobile-menu__logo" aria-label="Studio 2020 Architects — Home">
        <img
          src="/images/icons/logo.png"
          alt="Studio 2020 Architects"
          className="mobile-menu__logo-img"
          width="180"
          height="44"
          draggable="false"
        />
      </a>

      {/* Close button */}
      <button
        className="mobile-menu__close"
        onClick={onClose}
        aria-label="Close navigation menu"
      >
        {/* SVG X icon — inline for zero dependency */}
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>

      {/* Nav links */}
      <nav aria-label="Mobile navigation">
        <ul className="mobile-menu__nav" role="list">
          {links.map(({ label, href }, i) => (
            <li key={href}>
              <a
                href={href}
                className={`mobile-menu__link${activeLink === href ? ' is-active' : ''}`}
                style={{ '--stagger-delay': `${i * 60}ms` }}
                onClick={(e) => {
                  e.preventDefault()
                  onLinkClick(href)
                  // Small delay so the menu close animation doesn't fight scroll
                  setTimeout(() => {
                    const target = document.querySelector(href)
                    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }, 300)
                }}
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* Footer hint */}
      <p className="mobile-menu__footer">+94 77 284 6001</p>
    </div>
  )
}

export default MobileMenu
