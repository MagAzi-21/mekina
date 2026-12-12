import { BreadcrumbHeader } from '../components/BreadcrumbHeader';
import { VehicleCarousel } from '../components/VehicleCarousel';

export function VehiclePage() {
  return (
    <>
      <BreadcrumbHeader
        title="Our Vehicles"
        items={[
          { label: 'Home', to: '/' },
          { label: 'Vehicles' },
        ]}
      />
      <VehicleCarousel />
    </>
  );
}
