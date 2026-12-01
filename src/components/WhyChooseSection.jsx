import { BadgeIndianRupee, MessageCircle, Trees, Users } from 'lucide-react';
import { WHY_CHOOSE_ITEMS } from '../config/siteConfig';

const ICONS = [BadgeIndianRupee, Users, Trees, MessageCircle];

export default function WhyChooseSection() {
  return (
    <section className="section why-section" aria-labelledby="why-choose-heading">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Why Choose Us</span>
          <h2 id="why-choose-heading" className="section-title">
            Comfort, Nature &amp; Value in One Place
          </h2>
          <p className="section-subtitle">
            Designed around what travelers visiting Idukki actually need—clean rooms, refreshing
            facilities, and straightforward WhatsApp booking.
          </p>
        </div>

        <div className="why__grid">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div key={item.title} className="why-card">
                <div className="why-card__icon" aria-hidden="true">
                  <Icon size={22} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
