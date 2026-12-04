import { ArrowRight, MapPin, MessageCircle } from 'lucide-react';
import { ACCOMMODATION_CATEGORIES, SITE_INFO } from '../config/siteConfig';

export default function Hero({ onBookNow }) {
  return (
    <section id="home" className="hero">
      <img
        src={SITE_INFO.heroImage}
        alt="Swimming pool and traditional tiled veranda at sunset in Asramam Tourist Home, Vazhavara, Idukki"
        className="hero__bg"
        fetchPriority="high"
      />
      <div className="hero__overlay" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="animate-fade-up">
          <div className="hero__location-pill">
            <MapPin size={15} aria-hidden="true" />
            <span>Vazhavara, Near Calvary Mount, Idukki, Kerala</span>
          </div>

          <h1 className="hero__title">{SITE_INFO.tagline}</h1>
          <p className="hero__subtitle">{SITE_INFO.heroSubheading}</p>

          <div className="hero__ctas">
            <button
              type="button"
              className="btn btn--whatsapp"
              onClick={() => onBookNow('')}
            >
              <MessageCircle size={18} aria-hidden="true" />
              <span>Book Your Stay on WhatsApp</span>
            </button>
            <a href="#accommodation" className="btn btn--outline-white">
              <span>Explore Accommodation</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>
          </div>

          <div className="hero__highlights" aria-label="Property highlights">
            <span className="hero__highlight-item">
              <span className="hero__highlight-dot" aria-hidden="true" />
              Rooms &amp; Dormitories from ₹400/person
            </span>
            <span className="hero__highlight-item">
              <span className="hero__highlight-dot" aria-hidden="true" />
              Swimming Pool &amp; Open Dining
            </span>
            <span className="hero__highlight-item">
              <span className="hero__highlight-dot" aria-hidden="true" />
              Families, Couples, Students &amp; Groups
            </span>
          </div>
        </div>

        <div className="hero__visual-stack animate-fade-up">
          <div className="hero__photo-card hero__photo-card--tall">
            <img
              src={SITE_INFO.heroSecondaryImages[0]}
              alt="Asramam Tourist Home multi-story accommodation building surrounded by Idukki greenery"
            />
          </div>

          <div className="hero__photo-card hero__photo-card--small">
            <img
              src={SITE_INFO.heroSecondaryImages[1]}
              alt="Traditional Kerala tiled villa and swimming pool courtyard at Asramam Tourist Home"
            />
          </div>

          <div className="hero__tariff-card">
            <h2 className="hero__tariff-title">Stay Tariffs at a Glance</h2>
            <ul className="hero__tariff-list">
              {ACCOMMODATION_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <span>{cat.name}</span>
                  <strong>
                    {cat.primaryPrice} / {cat.primaryUnit === 'per room' ? 'room' : 'person'}
                  </strong>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
