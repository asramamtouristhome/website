import { useEffect, useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { NAV_LINKS, SITE_INFO } from '../config/siteConfig';

export default function Navbar({ pathname, onNavigate, onBookNow }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    onNavigate(href);
  };

  const isActiveLink = (href) => {
    if (href === '/') return pathname === '/';
    if (href.startsWith('/#')) return false;
    return pathname === href;
  };

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        <a
          href="/"
          className="navbar__brand"
          aria-label="Asramam Tourist Home - Home"
          onClick={(e) => handleNavClick(e, '/')}
        >
          <img
            src={SITE_INFO.logo}
            alt="Asramam Tourist Home logo"
            className="navbar__logo"
          />
          <div className="navbar__brand-text">
            <span className="navbar__brand-name">ASRAMAM</span>
            <span className="navbar__brand-sub">TOURIST HOME • IDUKKI</span>
          </div>
        </a>

        <nav aria-label="Primary navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`navbar__link${isActiveLink(link.href) ? ' is-active' : ''}`}
                  aria-current={isActiveLink(link.href) ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <a href={SITE_INFO.phoneHref} className="navbar__phone" aria-label="Call Asramam Tourist Home">
            <Phone size={15} aria-hidden="true" />
            <span>{SITE_INFO.phoneDisplay}</span>
          </a>
          <button
            type="button"
            className="btn btn--whatsapp btn--sm navbar__book-btn"
            onClick={() => onBookNow('')}
          >
            <MessageCircle size={16} aria-hidden="true" />
            <span className="navbar__book-full">Book on WhatsApp</span>
            <span className="navbar__book-short">Book</span>
          </button>
          <button
            type="button"
            className="navbar__toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`mobile-drawer__link${isActiveLink(link.href) ? ' is-active' : ''}`}
              aria-current={isActiveLink(link.href) ? 'page' : undefined}
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.label}
            </a>
          ))}
          <a
            href={SITE_INFO.phoneHref}
            className="btn btn--outline"
            onClick={() => setMenuOpen(false)}
          >
            <Phone size={16} aria-hidden="true" />
            <span>Call {SITE_INFO.phoneDisplay}</span>
          </a>
        </div>
      )}
    </header>
  );
}
