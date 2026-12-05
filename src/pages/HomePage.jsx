import { ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import FreshUpBreakfastSection from '../components/FreshUpBreakfastSection';
import AboutSection from '../components/AboutSection';
import AccommodationSection from '../components/AccommodationSection';
import RoomInventorySection from '../components/RoomInventorySection';
import WhyChooseSection from '../components/WhyChooseSection';
import FaqSection from '../components/FaqSection';
import EnquiryCtaBanner from '../components/EnquiryCtaBanner';
import facilityPool from '../assets/images/facility-swimming-pool.jpg';
import villaNight from '../assets/images/villa-pool-night.jpg';
import lakeView from '../assets/images/attraction-lake-viewpoint.jpg';
import balconyView from '../assets/images/balcony-hill-view.jpg';

const EXPLORE_CARDS = [
  {
    href: '/facilities',
    eyebrow: 'Amenities',
    title: 'Facilities',
    description:
      'Swimming pool, Ayurvedic spa, open restaurant, campfire, fresh-up washrooms, and breakfast enquiries.',
    image: facilityPool,
    alt: 'Outdoor swimming pool facility at Asramam Tourist Home in Vazhavara, Idukki',
    cta: 'Explore Facilities',
  },
  {
    href: '/gallery',
    eyebrow: 'Property Photos',
    title: 'Photo Gallery',
    description:
      'Browse real photographs of our buildings, swimming pool, premium rooms, private pool villa, and dormitories.',
    image: villaNight,
    alt: 'Private Pool Villa illuminated at night at Asramam Tourist Home',
    cta: 'View Full Gallery',
  },
  {
    href: '/attractions',
    eyebrow: 'Sightseeing',
    title: 'Nearby Attractions',
    description:
      'Visit Idukki Dam, Calvary Mount, and enjoy free entry to Asramam Lake View Point for staying guests.',
    image: lakeView,
    alt: 'Idukki Dam Asramam Lake View Point panoramic hills and reservoir',
    cta: 'Explore Attractions',
  },
  {
    href: '/contact',
    eyebrow: 'Directions & Enquiries',
    title: 'Contact & Location',
    description:
      'Reach +91 6282405244 on phone or WhatsApp, view our emails, and open Vazhavara Google Maps directions.',
    image: balconyView,
    alt: 'Hillside balcony view at Asramam Tourist Home in Vazhavara, Idukki',
    cta: 'Contact & Map',
  },
];

export default function HomePage({ onBookNow, onViewDetails, onNavigate, onEnquireGroup }) {
  return (
    <>
      <Hero onBookNow={onBookNow} />
      <FreshUpBreakfastSection onEnquireGroup={onEnquireGroup} />
      <AboutSection onBookNow={onBookNow} />
      <AccommodationSection onBookNow={onBookNow} onViewDetails={onViewDetails} />
      <RoomInventorySection />
      <WhyChooseSection />

      <section className="section section--warm" aria-labelledby="explore-pages-heading">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">Discover More</span>
            <h2 id="explore-pages-heading" className="section-title">
              Explore Facilities, Gallery, Attractions &amp; Directions
            </h2>
            <p className="section-subtitle">
              Visit our dedicated pages for full details on property facilities, actual photographs,
              nearby sightseeing, and verified Google Maps directions.
            </p>
          </div>

          <div className="explore-grid">
            {EXPLORE_CARDS.map((card) => (
              <a
                key={card.href}
                href={card.href}
                className="explore-card"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(card.href);
                }}
              >
                <div className="explore-card__media">
                  <img src={card.image} alt={card.alt} loading="lazy" />
                  <span className="explore-card__tag">{card.eyebrow}</span>
                </div>
                <div className="explore-card__body">
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  <span className="explore-card__link">
                    <span>{card.cta}</span>
                    <ArrowRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <FaqSection />
      <EnquiryCtaBanner onBookNow={onBookNow} />
    </>
  );
}
