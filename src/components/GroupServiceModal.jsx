import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, ExternalLink, MessageCircle, X } from 'lucide-react';
import { FRESHUP_BREAKFAST_PACKAGE, SITE_INFO } from '../config/siteConfig';
import {
  buildGroupServiceMessage,
  buildWhatsAppUrl,
  getTodayIsoDate,
  validateGroupServiceForm,
} from '../utils/whatsapp';

const INITIAL_GROUP_FORM = {
  name: '',
  phone: '',
  visitDate: '',
  guests: '30',
  notes: '',
};

export default function GroupServiceModal({ onClose }) {
  const [form, setForm] = useState(INITIAL_GROUP_FORM);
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
    const validationErrors = validateGroupServiceForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const message = buildGroupServiceMessage(form);
    const whatsappUrl = buildWhatsAppUrl(message);
    setSubmittedState({ message, whatsappUrl });
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="group-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <span className="section-eyebrow" style={{ marginBottom: 6 }}>
              {FRESHUP_BREAKFAST_PACKAGE.price} / {FRESHUP_BREAKFAST_PACKAGE.priceUnit} •{' '}
              {FRESHUP_BREAKFAST_PACKAGE.capacity}
            </span>
            <h3 id="group-modal-title">Group Fresh-Up &amp; Breakfast Enquiry</h3>
            <p>
              Separate group refreshment service for tourist groups, school/college trips, buses,
              and excursion groups.
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close group booking enquiry form"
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
                Your group booking enquiry is ready. Please <strong>tap “Send” in WhatsApp</strong>{' '}
                to send it to our team ({SITE_INFO.phoneDisplay}). Opening WhatsApp does not confirm
                your booking—availability and final group arrangements will be confirmed by our
                property team on WhatsApp.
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
                Prepared Group Enquiry Message:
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
              <label htmlFor="group-name">Customer / Group Name *</label>
              <input
                id="group-name"
                type="text"
                placeholder="Enter your name or group/institution"
                value={form.name}
                onChange={handleChange('name')}
                required
              />
              {errors.name && <span className="form-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="group-phone">Contact / WhatsApp Number *</label>
              <input
                id="group-phone"
                type="tel"
                placeholder="e.g. +91 9876543210"
                value={form.phone}
                onChange={handleChange('phone')}
                required
              />
              {errors.phone && <span className="form-error">{errors.phone}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="group-date">Visit Date *</label>
              <input
                id="group-date"
                type="date"
                min={today}
                value={form.visitDate}
                onChange={handleChange('visitDate')}
                required
              />
              {errors.visitDate && <span className="form-error">{errors.visitDate}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="group-guests">Number of Guests (Max 300) *</label>
              <input
                id="group-guests"
                type="number"
                min="1"
                max="300"
                value={form.guests}
                onChange={handleChange('guests')}
                required
              />
              {errors.guests && <span className="form-error">{errors.guests}</span>}
            </div>

            <div className="form-field form-field--full">
              <label htmlFor="group-notes">Additional Requirements (Optional)</label>
              <textarea
                id="group-notes"
                rows={2}
                placeholder="Arrival time, bus count, breakfast timing, special notes, etc."
                value={form.notes}
                onChange={handleChange('notes')}
              />
            </div>

            <div className="booking-notice">
              <AlertCircle size={18} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{FRESHUP_BREAKFAST_PACKAGE.separateNotice}</span>
            </div>

            <div className="form-field form-field--full">
              <button type="submit" className="btn btn--whatsapp" style={{ width: '100%' }}>
                <MessageCircle size={18} aria-hidden="true" />
                <span>Send Group Enquiry on WhatsApp</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
