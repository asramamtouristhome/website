import { ATTRACTIONS } from '../config/siteConfig';

export default function AttractionsSection() {
  return (
    <section id="attractions" className="section section--white">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Nearby Attractions</span>
          <h2 className="section-title">Discover Idukki From Vazhavara</h2>
          <p className="section-subtitle">
            Stay close to Idukki’s scenic highlights—including complimentary guest entry to the
            Asramam Lake View Point.
          </p>
        </div>

        <div className="attractions__grid">
          {ATTRACTIONS.map((spot) => {
            const isExclusive = spot.id === 'asramam-lake-view';
            return (
              <article key={spot.id} className="attraction-card">
                <div className="attraction-card__img">
                  <img
                    src={spot.image}
                    alt={`${spot.name} near Asramam Tourist Home, Vazhavara, Idukki`}
                    loading="lazy"
                  />
                </div>
                <div className="attraction-card__body">
                  <span
                    className={`attraction-card__badge${
                      isExclusive ? ' attraction-card__badge--exclusive' : ''
                    }`}
                  >
                    {spot.badge}
                  </span>
                  <h3 className="attraction-card__title">{spot.name}</h3>
                  <p className="attraction-card__desc">{spot.description}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
