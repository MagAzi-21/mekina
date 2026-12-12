import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSecretAdminTrigger, useSiteData } from '../data/siteStore';
import { useWowReveal } from '../hooks/useWowReveal';

export function GallerySection() {
  const { gallery } = useSiteData();
  const handleSecretAdminClick = useSecretAdminTrigger();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const headingReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.1s',
  });
  const gridReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.2s',
  });

  const handlePrev = useCallback(() => {
    if (gallery.length === 0) return;
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + gallery.length) % gallery.length
    );
  }, [gallery.length]);

  const handleNext = useCallback(() => {
    if (gallery.length === 0) return;
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % gallery.length));
  }, [gallery.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, handlePrev, handleNext]);

  const featured = gallery[0];
  const tiles = gallery.slice(1);
  const currentItem = activeIndex !== null ? gallery[activeIndex] ?? null : null;

  return (
    <section className="gallery-editorial">
      <div className="container">
        <div
          ref={headingReveal.ref}
          className={`about-editorial-header wow ${headingReveal.className}`}
          style={headingReveal.style}
        >
          <h2 className="about-editorial-title" onClick={handleSecretAdminClick}>
            Import <span className="text-primary">Gallery</span>
          </h2>

          <div className="about-editorial-side">
            <p className="about-editorial-micro mb-0">
              Inspected Units
              <br />
              Port Arrivals
              <br />
              Addis Ababa
            </p>
            <Link
              to="/vehicles"
              className="hero-cta-circle"
              aria-label="View available vehicles"
            >
              <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
            </Link>
          </div>
        </div>

        <div
          ref={gridReveal.ref}
          className={`row g-4 align-items-stretch wow ${gridReveal.className}`}
          style={gridReveal.style}
        >
          {featured && (
            <div className={tiles.length > 0 ? 'col-lg-6' : 'col-12'}>
              <button
                type="button"
                className="gallery-editorial-card gallery-editorial-featured h-100 w-100 text-start"
                onClick={() => setActiveIndex(0)}
                aria-label={`View ${featured.label}`}
              >
                <img
                  src={featured.image}
                  alt={featured.label}
                  className="gallery-editorial-img"
                />
              </button>
            </div>
          )}

          {tiles.length > 0 && (
            <div className="col-lg-6">
              <div className="row g-4 h-100">
                {tiles.map((item, idx) => (
                  <div key={item.id} className="col-6">
                    <button
                      type="button"
                      className="gallery-editorial-card gallery-editorial-tile w-100 text-start"
                      onClick={() => setActiveIndex(idx + 1)}
                      aria-label={`View ${item.label}`}
                    >
                      <img
                        src={item.image}
                        alt={item.label}
                        className="gallery-editorial-img"
                      />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {currentItem && activeIndex !== null && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={currentItem.label}
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            className="gallery-lightbox-close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close gallery"
          >
            <i className="fas fa-times"></i>
          </button>

          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-prev"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Previous image"
          >
            <i className="fas fa-arrow-left"></i>
          </button>

          <div
            className="gallery-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={currentItem.image}
              alt={currentItem.label}
              className="gallery-lightbox-img"
            />
            <div className="gallery-lightbox-caption">
              <span>{currentItem.label}</span>
              <span>
                {activeIndex + 1} / {gallery.length}
              </span>
            </div>
          </div>

          <button
            type="button"
            className="gallery-lightbox-nav gallery-lightbox-next"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Next image"
          >
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      )}
    </section>
  );
}
