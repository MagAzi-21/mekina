import { Link } from 'react-router-dom';
import { useWowReveal } from '../hooks/useWowReveal';
import { BlogPost } from '../types';

interface BlogCardProps {
  post: BlogPost;
}

export function BlogCard({ post }: BlogCardProps) {
  const reveal = useWowReveal<HTMLDivElement>({
    animation: 'fadeInUp',
    delay: post.delay,
  });

  return (
    <div
      ref={reveal.ref}
      className={`col-md-6 col-lg-4 wow ${reveal.className}`}
      style={reveal.style}
    >
      <div className="delivery-editorial-card">
        <div className="delivery-editorial-img-wrap">
          <img src={post.image} className="delivery-editorial-img" alt={post.title} />
          <span className="delivery-editorial-badge">{post.date}</span>
        </div>

        <div className="delivery-editorial-body">
          <div className="d-flex align-items-center justify-content-between gap-3">
            <div>
              <span className="vehicle-editorial-tag d-block mb-1">{post.origin}</span>
              <h4 className="delivery-editorial-title mb-0">{post.title}</h4>
            </div>
            <Link
              to="/contact"
              className="hero-cta-circle flex-shrink-0"
              aria-label={`Inquire about ${post.title}`}
            >
              <i className="fas fa-arrow-up" style={{ transform: 'rotate(45deg)' }}></i>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
