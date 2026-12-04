import { ExternalLink, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { SITE_INFO } from '../config/siteConfig';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { FacebookIcon, InstagramIcon } from './SocialIcons';

export default function ContactSection({ onBookNow }) {
  return (
    <section id="contact" className="section section--warm">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact Us</span>
          <h2 className="section-title">Reach Asramam Tourist Home</h2>
          <p className="section-subtitle">
            Have questions about group rates, breakfast availability, or directions to Vazhavara?
            Message us on WhatsApp or call us directly.
          </p>
        </div>

        <div className="contact__grid">
          <div className="contact__card">
            <div className="contact__item">
              <div className="contact__icon" aria-hidden="true">
                <Phone size={20} />
              </div>
              <div>
                <div className="contact__label">Phone</div>
                <div className="contact__value">
                  <a href={SITE_INFO.phoneHref}>{SITE_INFO.phoneDisplay}</a>
                </div>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__icon" aria-hidden="true">
                <MessageCircle size={20} />
              </div>
              <div>
                <div className="contact__label">WhatsApp Booking</div>
                <div className="contact__value">
                  <a href={buildWhatsAppUrl()} target="_blank" rel="noopener noreferrer">
                    {SITE_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact__label">General Email</div>
                <div className="contact__value">
                  <a href={`mailto:${SITE_INFO.email}`}>{SITE_INFO.email}</a>
                </div>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__icon" aria-hidden="true">
                <Mail size={20} />
              </div>
              <div>
                <div className="contact__label">Booking Email</div>
                <div className="contact__value">
                  <a href={`mailto:${SITE_INFO.bookingEmail}`}>{SITE_INFO.bookingEmail}</a>
                </div>
              </div>
            </div>

            <div className="contact__item">
              <div className="contact__icon" aria-hidden="true">
                <MapPin size={20} />
              </div>
              <div>
                <div className="contact__label">Address</div>
                <div className="contact__value">
                  {SITE_INFO.addressShort}
                  <br />
                  <small style={{ color: 'var(--color-ink-light)' }}>
                    Google Maps Plus Code: {SITE_INFO.plusCode}
                  </small>
                </div>
              </div>
            </div>

            <div className="contact__socials" aria-label="Follow Asramam Tourist Home">
              <span className="contact__label">Follow Us</span>
              <div className="contact__social-row">
                <a
                  href={SITE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <InstagramIcon size={16} />
                  <span>Instagram</span>
                </a>
                <a
                  href={SITE_INFO.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-pill"
                >
                  <FacebookIcon size={16} />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            <div className="contact__cta-row">
              <button
                type="button"
                className="btn btn--whatsapp"
                style={{ flex: 1 }}
                onClick={() => onBookNow('')}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Send Booking Enquiry</span>
              </button>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--outline"
              >
                Quick WhatsApp Chat
              </a>
            </div>
          </div>

          <div className="contact__map-wrap">
            <iframe
              title="Asramam Tourist Home (Asramam Health Resorts), Vazhavara, Idukki on Google Maps"
              src={SITE_INFO.mapsEmbedUrl}
              className="contact__map-frame"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact__map-footer">
              <span>{SITE_INFO.addressShort}</span>
              <a
                href={SITE_INFO.mapsQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary btn--sm"
              >
                <span>Open in Google Maps</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
