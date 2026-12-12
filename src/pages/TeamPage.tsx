import { BreadcrumbHeader } from '../components/BreadcrumbHeader';
import { TeamSection } from '../components/TeamSection';

export function TeamPage() {
  return (
    <>
      <BreadcrumbHeader
        title="Customer Support"
        items={[
          { label: 'Home', to: '/' },
          { label: 'Team' },
        ]}
      />
      <TeamSection />
    </>
  );
}
