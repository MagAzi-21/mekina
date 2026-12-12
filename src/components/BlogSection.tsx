import { Link } from 'react-router-dom';
import { useSecretAdminTrigger, useSiteData } from '../data/siteStore';
import { useWowReveal } from '../hooks/useWowReveal';
import { BlogCard } from './BlogCard';

export function BlogSection() {
  const { deliveries } = useSiteData();
  const handleSecretAdminClick = useSecretAdminTrigger();
  const headingReveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: '0.1s',
  });

  return (
    <section className="deliveries-editorial">
      <div className="container">
        <div
          ref={headingReveal.ref}
          className={`about-editorial-header wow ${headingReveal.className}`}
          style={headingReveal.style}
        >
          <h2 className="about-editorial-title" onClick={handleSecretAdminClick}>
            Recent <span className="text-primary">Deliveries</span>
          </h2>

          <div className="about-editorial-side">
            <p className="about-editorial-micro">
              Verified Imports
              <br />
              Cleared &amp; Handed Over
              <br />
              Addis Ababa
            </p>
            <Link
              to="/vehicles"
              className="hero-cta-circle"
              aria-label="Explore available vehicles"
            >
              <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
            </Link>
          </div>
        </div>

        <div className="row g-4">
          {deliveries.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
