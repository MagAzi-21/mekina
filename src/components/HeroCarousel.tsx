import { useState } from 'react';
import { Link } from 'react-router-dom';

const FEATURED_MODELS = [
  {
    topWord: 'FIND YOUR',
    bottomWord: 'DREAM CAR',
    modelLabel: 'MERCEDES BENZ R3',
    code: 'FLEET NO. 01',
    image: '/assets/car-1.png',
    thumbImage: '/assets/car-3.png',
  },
  {
    topWord: 'FIND YOUR',
    bottomWord: 'DREAM CAR',
    modelLabel: 'TESLA MODEL S PLAID',
    code: 'FLEET NO. 02',
    image: '/assets/car-3.png',
    thumbImage: '/assets/car-1.png',
  },
  {
    topWord: 'FIND YOUR',
    bottomWord: 'DREAM CAR',
    modelLabel: 'HYUNDAI KONA ELECTRIC',
    code: 'FLEET NO. 03',
    image: '/assets/car-4.png',
    thumbImage: '/assets/car-2.png',
  },
];

export function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = FEATURED_MODELS[activeIndex];

  const handleNextModel = () => {
    setActiveIndex((prev) => (prev + 1) % FEATURED_MODELS.length);
  };

  return (
    <section className="hero-editorial">
      <div className="container">
        <div className="hero-top-row">
          <div className="hero-barcode-wrap">
            <div className="hero-barcode-box" aria-hidden="true">
              <svg width="74" height="32" viewBox="0 0 74 32" fill="none">
                <rect x="0" y="0" width="3" height="32" fill="currentColor" />
                <rect x="5" y="0" width="1" height="32" fill="currentColor" />
                <rect x="8" y="0" width="4" height="32" fill="currentColor" />
                <rect x="14" y="0" width="2" height="32" fill="currentColor" />
                <rect x="19" y="0" width="1" height="32" fill="currentColor" />
                <rect x="22" y="0" width="5" height="32" fill="currentColor" />
                <rect x="29" y="0" width="2" height="32" fill="currentColor" />
                <rect x="34" y="0" width="3" height="32" fill="currentColor" />
                <rect x="40" y="0" width="1" height="32" fill="currentColor" />
                <rect x="44" y="0" width="4" height="32" fill="currentColor" />
                <rect x="50" y="0" width="2" height="32" fill="currentColor" />
                <rect x="55" y="0" width="3" height="32" fill="currentColor" />
                <rect x="61" y="0" width="1" height="32" fill="currentColor" />
                <rect x="65" y="0" width="4" height="32" fill="currentColor" />
                <rect x="71" y="0" width="3" height="32" fill="currentColor" />
              </svg>
            </div>
            <div className="hero-barcode-meta">
              <div>{current.code}</div>
              <div>{current.modelLabel}</div>
            </div>
          </div>

          <h1 className="hero-display-text hero-word-top">{current.topWord}</h1>

          <div className="hero-thumb-card">
            <img src={current.thumbImage} alt="Featured vehicle preview" />
          </div>
        </div>

        <div className="hero-stage">
          <div className="hero-display-text hero-word-bottom">{current.bottomWord}</div>
          <div className="hero-car-wrap">
            <img
              src={current.image}
              alt={current.modelLabel}
              className="hero-car-img"
            />
          </div>
        </div>

        <div className="hero-bottom-row">
          <div>
            <div className="hero-tagline">
              ELEVATE YOUR DRIVE
              <br />
              FIND YOUR DREAM CAR
              <br />
              WITH MEKINA TODAY
            </div>
            <div className="hero-cta-group">
              <Link to="/vehicles" className="hero-cta-pill">
                See Full Catalog
              </Link>
              <Link
                to="/vehicles"
                className="hero-cta-circle"
                aria-label="Explore full vehicle catalog"
              >
                <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
              </Link>
            </div>
          </div>

          <div className="hero-series-control">
            <button
              type="button"
              className="hero-plus-btn"
              onClick={handleNextModel}
              aria-label="Cycle featured vehicle"
              title="Next featured model"
            >
              <i className="fas fa-plus"></i>
            </button>
            <div className="hero-series-label">Next</div>
          </div>
        </div>
      </div>
    </section>
  );
}
