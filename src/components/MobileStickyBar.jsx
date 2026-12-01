import { MessageCircle, Phone } from 'lucide-react';
import { SITE_INFO } from '../config/siteConfig';

export default function MobileStickyBar({ onBookNow }) {
  return (
    <>
      <button
        type="button"
        className="floating-wa"
        onClick={() => onBookNow('')}
        aria-label="Open WhatsApp booking enquiry"
      >
        <MessageCircle size={20} aria-hidden="true" />
        <span>Book on WhatsApp</span>
      </button>

      <div className="mobile-sticky-bar" role="region" aria-label="Quick booking actions">
        <a href={SITE_INFO.phoneHref} className="btn btn--outline btn--sm">
          <Phone size={16} aria-hidden="true" />
          <span>Call Now</span>
        </a>
        <button
          type="button"
          className="btn btn--whatsapp btn--sm"
          onClick={() => onBookNow('')}
        >
          <MessageCircle size={16} aria-hidden="true" />
          <span>Book on WhatsApp</span>
        </button>
      </div>
    </>
  );
}
