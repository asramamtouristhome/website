import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_CATEGORIES, GALLERY_ITEMS } from '../config/siteConfig';

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredItems =
    activeCategory === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPrev();
      else if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <section id="gallery" className="section section--warm">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Photo Gallery</span>
          <h2 className="section-title">Explore Asramam Tourist Home</h2>
          <p className="section-subtitle">
            Browse real photographs of our property exterior, swimming pool, rooms, private pool
            villa, dormitories, and guest facilities.
          </p>
        </div>

        <div className="gallery__filters" role="tablist" aria-label="Gallery categories">
          {GALLERY_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              className={`gallery__filter-btn${activeCategory === category ? ' is-active' : ''}`}
              onClick={() => {
                setActiveCategory(category);
                setLightboxIndex(null);
              }}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="gallery__grid">
          {filteredItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              className="gallery__item"
              onClick={() => setLightboxIndex(idx)}
              aria-label={`View larger photo: ${item.title}`}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
              <div className="gallery__caption">
                <span className="gallery__caption-cat">{item.category}</span>
                <span className="gallery__caption-title">{item.title}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activePhoto && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`Image preview: ${activePhoto.title}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) closeLightbox();
          }}
        >
          <button
            type="button"
            className="lightbox__close"
            onClick={closeLightbox}
            aria-label="Close photo preview"
          >
            <X size={22} />
          </button>

          {filteredItems.length > 1 && (
            <>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                onClick={showPrev}
                aria-label="Previous photo"
              >
                <ChevronLeft size={24} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                onClick={showNext}
                aria-label="Next photo"
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}

          <div className="lightbox__content">
            <img src={activePhoto.src} alt={activePhoto.alt} className="lightbox__img" />
            <div className="lightbox__meta">
              <span>{activePhoto.category}</span>
              <p>{activePhoto.title}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
