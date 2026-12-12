import { BreadcrumbHeader } from '../components/BreadcrumbHeader';
import { ContactSection } from '../components/ContactSection';

export function ContactPage() {
  return (
    <>
      <BreadcrumbHeader
        title="Contact Us"
        items={[
          { label: 'Home', to: '/' },
          { label: 'Contact' },
        ]}
      />
      <ContactSection />
    </>
  );
}
