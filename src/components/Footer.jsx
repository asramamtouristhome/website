import { MessageCircle } from 'lucide-react';
import { ACCOMMODATION_CATEGORIES, NAV_LINKS, SITE_INFO } from '../config/siteConfig';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

const QUICK_LINKS = NAV_LINKS.filter((item) => item.label !== 'Attractions');
const CURRENT_YEAR = new Date().getFullYear();

export default function Footer({ onNavigate, onBookNow }) {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__logo-row">
              <img
                src={SITE_INFO.logo}
                alt="Asramam Tourist Home logo"
                className="footer__logo"
                loading="lazy"
              />
              <span className="footer__title">{SITE_INFO.businessName}</span>
            </div>
            <p className="footer__tagline">{SITE_INFO.tagline}</p>
            <p style={{ fontSize: '0.88rem', opacity: 0.85, maxWidth: 320 }}>
              {SITE_INFO.addressShort}
            </p>
            <div className="footer__socials" aria-label="Social media profiles">
              <a
                href={SITE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Asramam Tourist Home on Instagram"
              >
                <InstagramIcon size={18} />
                <span>Instagram</span>
              </a>
              <a
                href={SITE_INFO.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-link"
                aria-label="Asramam Tourist Home on Facebook"
              >
                <FacebookIcon size={18} />
                <span>Facebook</span>
              </a>
            </div>
          </div>

          <div>
            <h3 className="footer__heading">Quick Links</h3>
            <ul className="footer__list">
              {QUICK_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.href);
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Contact Details</h3>
            <ul className="footer__list">
              <li>
                Phone: <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
              </li>
              <li>
                Email: <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
              </li>
              <li>
                Booking: <a href={`mailto:${SITE_INFO.bookingEmail}`}>{SITE_INFO.bookingEmail}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="footer__heading">Stay Tariffs &amp; Booking</h3>
            <ul className="footer__list" style={{ marginBottom: 14 }}>
              {ACCOMMODATION_CATEGORIES.map((cat) => (
                <li key={cat.id} style={{ fontSize: '0.83rem' }}>
                  {cat.name}: <strong>{cat.primaryPrice}</strong>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="btn btn--whatsapp btn--sm"
              onClick={() => onBookNow('')}
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Book via WhatsApp</span>
            </button>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {CURRENT_YEAR} {SITE_INFO.businessName}. All rights reserved.
          </span>
          <span>Domain: asramamtouristhome.in • Vazhavara, Idukki, Kerala</span>
        </div>
      </div>
    </footer>
  );
}
