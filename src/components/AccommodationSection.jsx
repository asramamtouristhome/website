import { Info, MessageCircle } from 'lucide-react';
import { ACCOMMODATION_CATEGORIES, SITE_INFO } from '../config/siteConfig';

export default function AccommodationSection({ onBookNow, onViewDetails }) {
  return (
    <section id="accommodation" className="section section--warm">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Accommodation</span>
          <h2 className="section-title">Comfortable Stays for Every Budget</h2>
          <p className="section-subtitle">
            Choose from four clear accommodation categories tailored for couples, families, student
            trips, and group tours in Idukki.
          </p>
        </div>

        <div className="accommodation__grid">
          {ACCOMMODATION_CATEGORIES.map((category) => (
            <article key={category.id} className="room-card">
              <div className="room-card__media">
                <img
                  src={category.image}
                  alt={`${category.name} at Asramam Tourist Home, Vazhavara, Idukki`}
                  loading="lazy"
                />
                <span className="room-card__cat-badge">{category.categoryLabel}</span>
              </div>

              <div className="room-card__body">
                <div className="room-card__header-row">
                  <h3 className="room-card__title">{category.name}</h3>
                  <span className="room-card__inventory">{category.inventoryBadge}</span>
                </div>

                <div className="room-card__pricing">
                  <div className="room-card__price-main">
                    <span className="room-card__amount">{category.primaryPrice}</span>
                    <span className="room-card__unit">{category.primaryUnit}</span>
                  </div>
                  {category.secondaryPrice && (
                    <div className="room-card__price-sub">
                      Group Stay: {category.secondaryPrice} ({category.secondaryNote})
                    </div>
                  )}
                </div>

                <p className="room-card__desc">{category.shortDesc}</p>

                <div className="room-card__actions">
                  <button
                    type="button"
                    className="btn btn--outline btn--sm"
                    onClick={() => onViewDetails(category)}
                  >
                    View Details
                  </button>
                  <button
                    type="button"
                    className="btn btn--whatsapp btn--sm"
                    onClick={() => onBookNow(category.formValue)}
                  >
                    <MessageCircle size={16} aria-hidden="true" />
                    <span>Book Now</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="accommodation__notice">
          <Info size={18} color="#14532D" aria-hidden="true" style={{ flexShrink: 0 }} />
          <span>{SITE_INFO.bookingDisclaimer}</span>
        </div>
      </div>
    </section>
  );
}
