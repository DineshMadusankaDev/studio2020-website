import { useState, useEffect } from 'react'
import Button from '../ui/Button'
import MobileMenu from './MobileMenu'
import './Header.css'

const NAV_LINKS = [
  { label: 'Home',     href: '#hero' },
  { label: 'About',   href: '#about' },
  { label: 'Services',href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Videos',  href: '#videos' },
  { label: 'Contact', href: '#contact' },
]

function Header() {
  const [isScrolled, setIsScrolled]     = useState(false)
  const [menuOpen,   setMenuOpen]       = useState(false)
  const [activeLink, setActiveLink]     = useState('')

  /* ── Scroll detection ──────────────────────────────────── */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* ── Lock body scroll when mobile menu is open ─────────── */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href) => {
    setActiveLink(href)
    setMenuOpen(false)
    // Imperative scroll — reliable in all browsers, incl. fixed containers
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      <header
        className={`header ${isScrolled ? 'header--solid' : 'header--transparent'} ${menuOpen ? 'is-menu-open' : ''}`}
        role="banner"
      >
        {/* Logo — client image */}
        <a href="#hero" className="header__logo" aria-label="Studio 2020 Architects — Home">
          <img
            src="/images/icons/logo.png"
            alt="Studio 2020 Architects"
            className="header__logo-img"
            width="180"
            height="44"
            draggable="false"
          />
        </a>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation">
          <ul className="header__nav" role="list">
            {NAV_LINKS.map(({ label, href }) => (
              <li key={href}>
                <a
                  href={href}
                  className={`header__nav-link${activeLink === href ? ' is-active' : ''}`}
                  onClick={() => handleNavClick(href)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: CTA + Hamburger */}
        <div className="header__actions">
          <Button
            variant="outline"
            className="header__cta"
            onClick={() => {
              setActiveLink('#contact')
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Get in Touch
          </Button>

          <button
            className={`header__hamburger${menuOpen ? ' is-open' : ''}`}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(prev => !prev)}
          >
            <span className="header__hamburger-line" />
            <span className="header__hamburger-line" />
            <span className="header__hamburger-line" />
          </button>
        </div>
      </header>

      {/* Mobile Menu overlay */}
      <MobileMenu
        isOpen={menuOpen}
        links={NAV_LINKS}
        activeLink={activeLink}
        onLinkClick={handleNavClick}
        onClose={() => setMenuOpen(false)}
      />
    </>
  )
}

export default Header
