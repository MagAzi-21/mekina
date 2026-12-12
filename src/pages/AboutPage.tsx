import { BreadcrumbHeader } from '../components/BreadcrumbHeader';
import { AboutSection } from '../components/AboutSection';

export function AboutPage() {
  return (
    <>
      <BreadcrumbHeader
        title="About Us"
        items={[
          { label: 'Home', to: '/' },
          { label: 'About' },
        ]}
      />
      <AboutSection />
    </>
  );
}
