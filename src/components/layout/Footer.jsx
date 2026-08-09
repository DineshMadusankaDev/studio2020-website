import './Footer.css'

const SOCIAL_LINKS = [
  { label: 'Instagram',  href: 'https://instagram.com/' },
  { label: 'LinkedIn',   href: 'https://linkedin.com/' },
  { label: 'Facebook',   href: 'https://facebook.com/' },
  { label: 'Houzz',      href: 'https://houzz.com/' },
]

const QUICK_NAV = [
  { label: 'Home',     href: '#hero' },
  { label: 'About',    href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Process',  href: '#process' },
  { label: 'Gallery',  href: '#gallery' },
  { label: 'Videos',   href: '#videos' },
  { label: 'Contact',  href: '#contact' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      <div className="footer__inner">
        
        {/* ── TOP TIER: Brand/Contact & Links ── */}
        <div className="footer__top-tier">
          
          <div className="footer__brand-contact">
            <a href="#hero" className="footer__logo-link" aria-label="Studio 2020 Architects — Back to top">
              <img
                src="/images/icons/logo.png"
                alt="Studio 2020 Architects"
                className="footer__logo-img"
                width="180"
                height="40"
                draggable="false"
                loading="lazy"
              />
            </a>
            <p className="footer__tagline">Architects &amp; Interior Design</p>

            <ul className="footer__contact-list" aria-label="Contact information">
              <li className="footer__contact-item">
                <a href="tel:+94772846001" className="footer__contact-link">
                  +94 77 284 6001
                </a>
              </li>
              <li className="footer__contact-item">
                <a href="mailto:studio@studio2020.lk" className="footer__contact-link">
                  studio@studio2020.lk
                </a>
              </li>
              <li className="footer__contact-item">Colombo, Sri Lanka</li>
              <li className="footer__contact-item">AIA-SL · B.Arch Hons · University of Moratuwa</li>
            </ul>
          </div>

          <div className="footer__links-cluster">
            <ul className="footer__nav-inline" aria-label="Quick navigation">
              {QUICK_NAV.map((nav, i) => (
                <li key={nav.href} className="footer__inline-item">
                  <a href={nav.href} className="footer__nav-link">{nav.label}</a>
                  {i < QUICK_NAV.length - 1 && <span className="footer__dot" aria-hidden="true">·</span>}
                </li>
              ))}
            </ul>

            <ul className="footer__social-inline" aria-label="Social media links">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.label} className="footer__inline-item">
                  <a
                    href={social.href}
                    className="footer__social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${social.label} (opens in new tab)`}
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* ── BOTTOM TIER: Divider & Copyright ── */}
        <hr className="footer__divider" aria-hidden="true" />
        
        <div className="footer__copyright">
          <p>
            &copy; {year} Studio 2020 Architects. All rights reserved. · Designed &amp; developed by{' '}
            <a 
              href="https://www.inflixtglobal.com" 
              className="footer__credit-link"
              target="_blank" 
              rel="noopener noreferrer"
            >
              Inflixt Global
            </a>
          </p>
        </div>
        
      </div>
    </footer>
  )
}

export default Footer
