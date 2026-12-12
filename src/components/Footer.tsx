import { Link } from 'react-router-dom';
import { useWowReveal } from '../hooks/useWowReveal';

export function Footer() {
  const footerReveal = useWowReveal<HTMLElement>({
    animation: 'fadeIn',
    delay: '0.1s',
  });

  return (
    <footer
      ref={footerReveal.ref}
      className={`footer-editorial wow ${footerReveal.className}`}
      style={footerReveal.style}
    >
      <div className="container">
        <div className="row g-4 g-lg-5 pb-5">
          <div className="col-md-6 col-lg-4">
            <Link to="/" className="footer-editorial-brand d-inline-flex align-items-center mb-3">
              <i className="fas fa-car-alt me-2"></i>
              <span>MEKINA</span>
            </Link>
            <p className="footer-editorial-desc mb-0">
              Direct global vehicle sourcing, verified pre-shipment inspections, and turnkey
              customs clearance delivered to your door.
            </p>
          </div>

          <div className="col-6 col-lg-2">
            <h5 className="footer-editorial-heading">Navigation</h5>
            <ul className="footer-editorial-links list-unstyled mb-0">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About</Link>
              </li>
              <li>
                <Link to="/vehicles">Vehicles</Link>
              </li>
              <li>
                <Link to="/team">Team</Link>
              </li>
              <li>
                <Link to="/deliveries">Deliveries</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          <div className="col-6 col-lg-3">
            <h5 className="footer-editorial-heading">Business Hours</h5>
            <div className="footer-editorial-meta">
              <div className="mb-2">
                <span className="footer-editorial-label">Mon - Friday</span>
                <div>09:00 AM - 07:00 PM</div>
              </div>
              <div className="mb-2">
                <span className="footer-editorial-label">Saturday</span>
                <div>10:00 AM - 05:00 PM</div>
              </div>
              <div>
                <span className="footer-editorial-label">Sunday</span>
                <div>Closed</div>
              </div>
            </div>
          </div>

          <div className="col-md-6 col-lg-3">
            <h5 className="footer-editorial-heading">Contact Info</h5>
            <ul className="footer-editorial-links list-unstyled mb-0">
              <li>
                <a href="#">
                  <i className="fa fa-map-marker-alt text-primary me-2"></i>Bole, Addis Ababa,
                  Ethiopia
                </a>
              </li>
              <li>
                <a href="mailto:imports@mekina.et">
                  <i className="fas fa-envelope text-primary me-2"></i>imports@mekina.et
                </a>
              </li>
              <li>
                <a href="tel:+01234567890">
                  <i className="fas fa-phone-alt text-primary me-2"></i>+012 345 67890
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-editorial-bottom">
          <span>© 2026 Mekina. All rights reserved.</span>
          <span>Global Car Import &amp; Sourcing</span>
        </div>
      </div>
    </footer>
  );
}
