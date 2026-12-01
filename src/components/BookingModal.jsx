import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, MessageCircle, X } from 'lucide-react';
import { ACCOMMODATION_CATEGORIES, SITE_INFO } from '../config/siteConfig';
import {
  buildBookingMessage,
  buildWhatsAppUrl,
  getTodayIsoDate,
  validateBookingForm,
} from '../utils/whatsapp';

const INITIAL_FORM = {
  name: '',
  phone: '',
  category: '',
  checkIn: '',
  checkOut: '',
  guests: '2',
  notes: '',
};

export default function BookingModal({ initialCategory, onClose }) {
  const [form, setForm] = useState(() => ({
    ...INITIAL_FORM,
    category: initialCategory || ACCOMMODATION_CATEGORIES[0].formValue,
  }));
  const [errors, setErrors] = useState({});
  const [submittedState, setSubmittedState] = useState(null);

  const today = getTodayIsoDate();

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  const handleChange = (field) => (e) => {
    const value = e.target.value;
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateBookingForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildBookingMessage(form);
    const whatsappUrl = buildWhatsAppUrl(message);
    setSubmittedState({ message, whatsappUrl });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <h3 id="booking-modal-title">WhatsApp Booking Enquiry</h3>
            <p>
              Fill in your stay details below to send a booking enquiry directly to Asramam Tourist
              Home on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close booking enquiry form"
          >
            <X size={18} />
          </button>
        </div>

        {submittedState ? (
          <div className="booking-submitted">
            <div className="booking-submitted__alert">
              <h4>
                <CheckCircle2
                  size={18}
                  style={{ verticalAlign: 'text-bottom', marginRight: 6 }}
                  aria-hidden="true"
                />
                Next Step: Press Send in WhatsApp
              </h4>
              <p style={{ fontSize: '0.9rem' }}>
                Your enquiry message is ready. Please <strong>tap “Send” in WhatsApp</strong> to
                deliver your request to our team ({SITE_INFO.phoneDisplay}). Opening WhatsApp does
                not confirm your booking—final availability checks and booking confirmation will be
                shared with you by our property team on WhatsApp.
              </p>
            </div>

            <div>
              <p
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  color: 'var(--color-ink-muted)',
                  marginBottom: 6,
                }}
              >
                Prepared Enquiry Message:
              </p>
              <pre className="booking-submitted__preview">{submittedState.message}</pre>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <a
                href={submittedState.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--whatsapp"
                style={{ flex: 1 }}
              >
                <MessageCircle size={17} aria-hidden="true" />
                <span>Open WhatsApp Again</span>
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <button
                type="button"
                className="btn btn--outline"
                onClick={() => setSubmittedState(null)}
              >
                Edit Details
              </button>
              <button type="button" className="btn btn--outline" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        ) : (
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="form-field">
              <label htmlFor="booking-name">Customer Name *</label>
              <input
                id="booking-name"
                type="text"
                placeholder="Enter your full name"
                value={form.name}
                onChange={handleChange('name')}
                required
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="booking-phone">Phone / WhatsApp Number *</label>
              <input
                id="booking-phone"
                type="tel"
                placeholder="e.g. +91 9876543210"
                value={form.phone}
                onChange={handleChange('phone')}
                required
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="booking-category">Accommodation Category *</label>
              <select
                id="booking-category"
                value={form.category}
                onChange={handleChange('category')}
                required
              >
                {ACCOMMODATION_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.formValue}>
                    {cat.formValue}
                  </option>
                ))}
              </select>
              {errors.category && <span className="form-error">{errors.category}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="booking-checkin">Check-in Date *</label>
              <input
                id="booking-checkin"
                type="date"
                min={today}
                value={form.checkIn}
                onChange={handleChange('checkIn')}
                required
              />
              {errors.checkIn && <span className="form-error">{errors.checkIn}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="booking-checkout">Check-out Date *</label>
              <input
                id="booking-checkout"
                type="date"
                min={form.checkIn || today}
                value={form.checkOut}
                onChange={handleChange('checkOut')}
                required
              />
              {errors.checkOut && <span className="form-error">{errors.checkOut}</span>}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="booking-guests">Number of Guests *</label>
              <input
                id="booking-guests"
                type="number"
                min="1"
                max="200"
                value={form.guests}
                onChange={handleChange('guests')}
                required
              />
              {errors.guests && <span className="form-error">{errors.guests}</span>}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="booking-notes">Additional Requirements (Optional)</label>
              <textarea
                id="booking-notes"
                rows={2}
                placeholder="Group stay enquiry, breakfast enquiry, campfire, arrival time, etc."
                value={form.notes}
                onChange={handleChange('notes')}
              />
            </div>

            <div className="booking-notice">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{SITE_INFO.bookingDisclaimer}</span>
            </div>

            <div className="form-field form-field--full">
              <button type="submit" className="btn btn--whatsapp" style={{ width: '100%' }}>
                <MessageCircle size={18} aria-hidden="true" />
                <span>Continue to WhatsApp Enquiry</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
