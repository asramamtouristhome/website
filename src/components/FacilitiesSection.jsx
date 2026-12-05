import { Coffee, Droplets, Flame, Sparkles, Sun, Utensils, Waves } from 'lucide-react';
import { FACILITIES } from '../config/siteConfig';

const ICON_MAP = {
  Waves,
  Sparkles,
  Sun,
  Utensils,
  Flame,
  Droplets,
  Coffee,
};

export default function FacilitiesSection() {
  return (
    <section id="facilities" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Our Facilities</span>
          <h2 className="section-title">Everything You Need for a Relaxed Stay</h2>
          <p className="section-subtitle">
            Enjoy refreshing amenities across the property—from our outdoor swimming pool and
            Ayurvedic spa to evening campfires and open dining.
          </p>
        </div>

        <div className="facilities__grid">
          {FACILITIES.map((facility) => {
            const IconComponent = ICON_MAP[facility.iconName] || Waves;
            return (
              <article key={facility.id} className="facility-card">
                <div className="facility-card__img">
                  <img
                    src={facility.image}
                    alt={`${facility.name} at Asramam Tourist Home in Vazhavara, Idukki`}
                    loading="lazy"
                  />
                  <div className="facility-card__icon-badge" aria-hidden="true">
                    <IconComponent size={20} />
                  </div>
                </div>
                <div className="facility-card__body">
                  <h3 className="facility-card__title">{facility.name}</h3>
                  <p className="facility-card__desc">{facility.description}</p>
                  {facility.note && <p className="facility-card__note">{facility.note}</p>}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
