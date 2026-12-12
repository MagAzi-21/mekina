import { BreadcrumbHeader } from '../components/BreadcrumbHeader';
import { BlogSection } from '../components/BlogSection';

export function BlogPage() {
  return (
    <>
      <BreadcrumbHeader
        title="Recent Deliveries"
        items={[
          { label: 'Home', to: '/' },
          { label: 'Deliveries' },
        ]}
      />
      <BlogSection />
    </>
  );
}
