import { CheckCircle2, MessageCircle } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../config/siteConfig';
import exteriorAerial from '../assets/images/exterior-aerial-cottages.jpg';
import balconyHillView from '../assets/images/balcony-hill-view.jpg';
import poolCourtyard from '../assets/images/pool-villa-courtyard.jpg';

export default function AboutSection({ onBookNow }) {
  return (
    <section id="about" className="section section--white">
      <div className="container about__grid">
        <div className="about__media">
          <div className="about__img-wrap about__img-wrap--main">
            <img
              src={exteriorAerial}
              alt="Aerial view of Asramam Tourist Home cottages, swimming pool, and Idukki hills"
              loading="lazy"
            />
          </div>
          <div className="about__img-wrap">
            <img
              src={balconyHillView}
              alt="Scenic corridor balcony overlooking lush green hills at Asramam Tourist Home"
              loading="lazy"
            />
          </div>
          <div className="about__img-wrap">
            <img
              src={poolCourtyard}
              alt="Swimming pool and traditional Kerala villa at Asramam Tourist Home"
              loading="lazy"
            />
          </div>
        </div>

        <div className="about__content">
          <span className="section-eyebrow">About Us</span>
          <h2 className="section-title">
            Your Welcoming, Budget-Friendly Stay in Vazhavara, Idukki
          </h2>
          <p className="about__text">
            Nestled in the serene greenery of Vazhavara near Calvary Mount,{' '}
            <strong>Asramam Tourist Home</strong> offers comfortable and affordable accommodation
            for tourists, families, couples, students, and large travel groups exploring Idukki.
            With multiple room and dormitory categories, a refreshing swimming pool, peaceful
            natural surroundings, and convenient access to nearby attractions, we focus on warm
            Kerala hospitality at honest prices.
          </p>

          <div className="about__highlights">
            {ABOUT_HIGHLIGHTS.map((item) => (
              <div key={item.title} className="about__highlight-box">
                <h3>
                  <CheckCircle2 size={17} color="#65A30D" aria-hidden="true" />
                  <span>{item.title}</span>
                </h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            className="btn btn--primary"
            onClick={() => onBookNow('')}
          >
            <MessageCircle size={17} aria-hidden="true" />
            <span>Enquire About Your Stay</span>
          </button>
        </div>
      </div>
    </section>
  );
}
