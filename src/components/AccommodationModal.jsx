import { useEffect } from 'react';
import { Check, MessageCircle, X } from 'lucide-react';
import { SITE_INFO } from '../config/siteConfig';

export default function AccommodationModal({ category, onClose, onBookNow }) {
  useEffect(() => {
    if (!category) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [category, onClose]);

  if (!category) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <span className="section-eyebrow" style={{ marginBottom: 8 }}>
              {category.categoryLabel}
            </span>
            <h3 id="detail-modal-title">{category.name}</h3>
            <p>
              {category.primaryPrice} {category.primaryUnit}
              {category.secondaryPrice
                ? ` • Group Stay: ${category.secondaryPrice} (${category.secondaryNote})`
                : ''}
            </p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close accommodation details"
          >
            <X size={18} />
          </button>
        </div>

        <div className="detail-gallery">
          {category.galleryImages.map((src, idx) => (
            <img
              key={src}
              src={src}
              alt={`${category.name} view ${idx + 1} at Asramam Tourist Home`}
              className={`detail-gallery__img${idx === 0 ? ' detail-gallery__img--lead' : ''}`}
            />
          ))}
        </div>

        <p style={{ color: 'var(--color-ink-muted)', fontSize: '0.94rem' }}>
          {category.detailDesc}
        </p>

        <ul className="detail-highlights">
          {category.highlights.map((item) => (
            <li key={item}>
              <Check size={17} color="#65A30D" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <p
          style={{
            fontSize: '0.84rem',
            color: 'var(--color-ink-muted)',
            marginBottom: 18,
          }}
        >
          {SITE_INFO.bookingDisclaimer}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
          <button
            type="button"
            className="btn btn--whatsapp"
            style={{ flex: 1 }}
            onClick={() => {
              const value = category.formValue;
              onClose();
              onBookNow(value);
            }}
          >
            <MessageCircle size={17} aria-hidden="true" />
            <span>Book This Stay on WhatsApp</span>
          </button>
          <button type="button" className="btn btn--outline" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
