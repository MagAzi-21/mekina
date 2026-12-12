import { useCallback } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { useSecretAdminTrigger, useSiteData } from '../data/siteStore';
import { useWowReveal } from '../hooks/useWowReveal';
import { VehicleCard } from './VehicleCard';

export function VehicleCarousel() {
  const { vehicles } = useSiteData();
  const handleSecretAdminClick = useSecretAdminTrigger();
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    [Autoplay({ delay: 4000, stopOnInteraction: false })]
  );

  const headingReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.1s',
  });
  const carouselReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.2s',
  });

  const scrollPrev = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  return (
    <section className="vehicles-editorial">
      <div className="container">
        <div
          ref={headingReveal.ref}
          className={`about-editorial-header wow ${headingReveal.className}`}
          style={headingReveal.style}
        >
          <div>
            <h2 className="about-editorial-title" onClick={handleSecretAdminClick}>
              Our <span className="text-primary">Vehicles</span>
            </h2>
          </div>

          <div className="vehicles-editorial-controls">
            <p className="about-editorial-micro mb-0">
              Direct Import Fleet
              <br />
              Inspected &amp; Cleared
              <br />
              Ready For Delivery
            </p>
            <div className="d-flex align-items-center gap-2">
              <button
                type="button"
                className="hero-cta-circle"
                onClick={scrollPrev}
                aria-label="Previous vehicle"
              >
                <i className="fas fa-arrow-left"></i>
              </button>
              <button
                type="button"
                className="hero-cta-circle"
                onClick={scrollNext}
                aria-label="Next vehicle"
              >
                <i className="fas fa-arrow-right"></i>
              </button>
            </div>
          </div>
        </div>

        <div
          ref={carouselReveal.ref}
          className={`categories-carousel wow ${carouselReveal.className}`}
          style={carouselReveal.style}
        >
          <div className="embla-viewport vehicles-embla-viewport" ref={emblaRef}>
            <div className="embla-container">
              {vehicles.map((vehicle) => (
                <div key={vehicle.id} className="embla-slide">
                  <VehicleCard vehicle={vehicle} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
