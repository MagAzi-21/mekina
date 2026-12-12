import { Link } from 'react-router-dom';
import { useWowReveal } from '../hooks/useWowReveal';

export function AboutSection() {
  const headerReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.1s',
  });
  const gridReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.2s',
  });

  return (
    <section className="about-editorial">
      <div className="container">
        <div
          ref={headerReveal.ref}
          className={`about-editorial-header wow ${headerReveal.className}`}
          style={headerReveal.style}
        >
          <h2 className="about-editorial-title">
            Luxury Meets
            <br />
            Precision
          </h2>

          <div className="about-editorial-side">
            <p className="about-editorial-micro">
              Elevate Your Drive
              <br />
              Experience Mekina
              <br />
              Quality Today
            </p>
            <Link
              to="/about"
              className="hero-cta-circle"
              aria-label="Learn more about Mekina"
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
          <div className="col-md-6 col-lg-4">
            <div className="about-bento-card about-bento-red">
              <Link
                to="/vehicles"
                className="about-bento-red-arrow"
                aria-label="Explore vehicle fleet"
              >
                <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
              </Link>

              <img
                src="/assets/car-3.png"
                alt="Luxury performance vehicle"
                className="about-bento-car my-3"
              />

              <div className="about-bento-red-caption">
                Exploring Performance
                <br />
                On Every Road
                <br />
                17+ Years Experience
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-4">
            <div className="about-bento-stack">
              <div className="about-bento-brand">
                <span className="about-bento-brand-icon">
                  <i className="fas fa-car-alt"></i>
                </span>
                <span className="about-bento-brand-name">MEKINA</span>
              </div>

              <div className="about-bento-trust">
                <div className="d-flex align-items-center justify-content-between gap-2">
                  <span className="vehicle-editorial-tag">Global Corridors</span>
                  <span className="about-editorial-micro mb-0">
                    EU • UAE • JP → ADDIS
                  </span>
                </div>
                <div>
                  <h4 className="about-bento-trust-label mb-1">
                    <span className="text-primary">500+</span> Delivered
                  </h4>
                  <div className="about-editorial-micro mb-0">
                    Inspected &amp; Customs Cleared
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-12 col-lg-4">
            <div className="about-bento-card about-bento-cta">
              <h3 className="about-bento-cta-title">
                Discover
                <br />
                Your
                <br />
                <span className="text-primary">99%</span>
                <br />
                Reliable
                <br />
                Dream Car
              </h3>

              <div className="hero-cta-group w-100">
                <Link to="/vehicles" className="hero-cta-pill flex-grow-1 text-center">
                  Explore Fleet
                </Link>
                <Link
                  to="/contact"
                  className="hero-cta-circle flex-shrink-0"
                  aria-label="Contact us to import"
                >
                  <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
