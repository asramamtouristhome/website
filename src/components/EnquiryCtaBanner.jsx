import { MessageCircle, Phone } from 'lucide-react';
import { SITE_INFO } from '../config/siteConfig';

export default function EnquiryCtaBanner({ onBookNow }) {
  return (
    <section className="section section--warm" style={{ paddingTop: 24, paddingBottom: 24 }}>
      <div className="container">
        <div className="cta-banner">
          <div>
            <h2>Planning a Family Trip or Group Stay in Idukki?</h2>
            <p>
              Send your check-in dates and guest count on WhatsApp. Our team will check
              availability and confirm your room or dormitory booking directly.
            </p>
          </div>
          <div className="cta-banner__actions">
            <button
              type="button"
              className="btn btn--whatsapp"
              onClick={() => onBookNow('')}
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Book Your Stay on WhatsApp</span>
            </button>
            <a href={SITE_INFO.phoneHref} className="btn btn--outline-white">
              <Phone size={17} aria-hidden="true" />
              <span>Call {SITE_INFO.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
