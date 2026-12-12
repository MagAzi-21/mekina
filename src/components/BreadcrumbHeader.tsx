import { Link } from 'react-router-dom';
import { useWowReveal } from '../hooks/useWowReveal';
import { BreadcrumbItem } from '../types';

interface BreadcrumbHeaderProps {
  title: string;
  items: BreadcrumbItem[];
}

export function BreadcrumbHeader({ title, items }: BreadcrumbHeaderProps) {
  const titleReveal = useWowReveal<HTMLHeadingElement>({
    animation: 'fadeInDown',
    delay: '0.1s',
  });
  const listReveal = useWowReveal<HTMLOListElement>({
    animation: 'fadeInDown',
    delay: '0.2s',
  });

  return (
    <section className="subpage-hero-editorial">
      <div className="container text-center">
        <ol
          ref={listReveal.ref}
          className={`subpage-breadcrumb breadcrumb d-inline-flex justify-content-center mb-3 wow ${listReveal.className}`}
          style={listReveal.style}
        >
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            return (
              <li
                key={item.label}
                className={`breadcrumb-item${isLast ? ' active text-primary' : ''}`}
              >
                {isLast ? (
                  item.label
                ) : item.to ? (
                  <Link to={item.to}>{item.label}</Link>
                ) : (
                  <a href="#">{item.label}</a>
                )}
              </li>
            );
          })}
        </ol>
        <h1
          ref={titleReveal.ref}
          className={`subpage-hero-title wow ${titleReveal.className}`}
          style={titleReveal.style}
        >
          {title}
        </h1>
      </div>
    </section>
  );
}
