import './Footer.css'

const SOCIAL_LINKS = [
  { label: 'Instagram',  href: 'https://instagram.com/' },
  { label: 'LinkedIn',   href: 'https://linkedin.com/' },
  { label: 'Facebook',   href: 'https://facebook.com/' },
  { label: 'Houzz',      href: 'https://houzz.com/' },
]

const QUICK_NAV = [
  { label: 'Home',     href: '#hero' },
  { label: 'About',   href: '#about' },
  { label: 'Services',href: '#services' },
  { label: 'Process', href: '#process' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Videos',  href: '#videos' },
  { label: 'Contact', href: '#contact' },
]

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer" role="contentinfo">
      {/* Gold gradient top divider */}
      <hr className="footer__divider" aria-hidden="true" />

      <div className="footer__inner">
        <div className="footer__grid">

          {/* ── Column 1: Contact Info ── */}
          <div className="footer__col">
            <a href="#hero" className="footer__logo-link" aria-label="Studio 2020 Architects — Back to top">
              <img
                src="/images/icons/logo.png"
                alt="Studio 2020 Architects"
                className="footer__logo-img"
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
              <li className="footer__contact-item">
                Colombo, Sri Lanka
              </li>
              <li className="footer__contact-item">
                AIA-SL · B.Arch Hons · University of Moratuwa
              </li>
            </ul>
          </div>

          {/* ── Column 2: Social Links ── */}
          <div className="footer__col">
            <p className="footer__col-title">Follow</p>
            <ul className="footer__social-list" aria-label="Social media links">
              {SOCIAL_LINKS.map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="footer__social-link"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${label} (opens in new tab)`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ── Column 3: Quick Nav ── */}
          <div className="footer__col">
            <p className="footer__col-title">Navigate</p>
            <ul className="footer__nav-list" aria-label="Quick navigation">
              {QUICK_NAV.map(({ label, href }) => (
                <li key={href}>
                  <a href={href} className="footer__nav-link">{label}</a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Copyright bar */}
        <div className="footer__copyright">
          <p>
            &copy; {year} Studio 2020 Architects. All rights reserved.
            <span> · </span>
            Designed &amp; developed with care.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
