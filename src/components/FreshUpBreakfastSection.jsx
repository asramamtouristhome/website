import { CheckCircle2, Coffee, Droplets, Info, MessageCircle, Users } from 'lucide-react';
import { FRESHUP_BREAKFAST_PACKAGE } from '../config/siteConfig';

export default function FreshUpBreakfastSection({ onEnquireGroup }) {
  return (
    <section
      id="freshup-breakfast"
      className="section section--warm freshup-section"
      aria-labelledby="freshup-package-heading"
    >
      <div className="container">
        <div className="freshup-card">
          <div className="freshup-card__content">
            <span className="section-eyebrow">{FRESHUP_BREAKFAST_PACKAGE.eyebrow}</span>
            <h2 id="freshup-package-heading" className="freshup-card__title">
              {FRESHUP_BREAKFAST_PACKAGE.title}
            </h2>
            <p className="freshup-card__subtitle">{FRESHUP_BREAKFAST_PACKAGE.subtitle}</p>

            <div className="freshup-metrics">
              <div className="freshup-metric freshup-metric--price">
                <span className="freshup-metric__label">Package Tariff</span>
                <div className="freshup-metric__value">
                  <strong>{FRESHUP_BREAKFAST_PACKAGE.price}</strong>
                  <span>/ {FRESHUP_BREAKFAST_PACKAGE.priceUnit}</span>
                </div>
              </div>

              <div className="freshup-metric">
                <span className="freshup-metric__label">Maximum Capacity</span>
                <div className="freshup-metric__cap">
                  <Users size={18} color="#14532D" aria-hidden="true" />
                  <strong>{FRESHUP_BREAKFAST_PACKAGE.capacity}</strong>
                </div>
              </div>
            </div>

            <div className="freshup-inclusions">
              <div className="freshup-inclusion-pill">
                <Droplets size={17} color="#14532D" aria-hidden="true" />
                <span>Fresh-up Facilities</span>
              </div>
              <div className="freshup-inclusion-pill">
                <Coffee size={17} color="#14532D" aria-hidden="true" />
                <span>Breakfast Service</span>
              </div>
            </div>

            <div className="freshup-audience">
              <span className="freshup-audience__label">Ideal For Group Stops:</span>
              <ul className="freshup-audience__list">
                {FRESHUP_BREAKFAST_PACKAGE.targetGroups.map((group) => (
                  <li key={group}>
                    <CheckCircle2 size={15} color="#65A30D" aria-hidden="true" />
                    <span>{group}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="freshup-actions">
              <button
                type="button"
                className="btn btn--whatsapp"
                onClick={onEnquireGroup}
              >
                <MessageCircle size={18} aria-hidden="true" />
                <span>{FRESHUP_BREAKFAST_PACKAGE.ctaLabel}</span>
              </button>
            </div>

            <div className="freshup-separate-note">
              <Info size={17} style={{ flexShrink: 0, marginTop: 2 }} aria-hidden="true" />
              <span>{FRESHUP_BREAKFAST_PACKAGE.separateNotice}</span>
            </div>
          </div>

          <div className="freshup-card__media">
            <div className="freshup-photo freshup-photo--main">
              <img
                src={FRESHUP_BREAKFAST_PACKAGE.image}
                alt="Clean modern fresh-up washrooms and mirrors for group visitors at Asramam Tourist Home"
                loading="lazy"
              />
            </div>
            <div className="freshup-photo freshup-photo--sub">
              <img
                src={FRESHUP_BREAKFAST_PACKAGE.secondaryImage}
                alt="Dedicated shower and fresh-up cubicles at Asramam Tourist Home, Vazhavara"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
