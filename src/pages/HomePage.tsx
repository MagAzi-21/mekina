import { HeroCarousel } from '../components/HeroCarousel';
import { AboutSection } from '../components/AboutSection';
import { VehicleCarousel } from '../components/VehicleCarousel';
import { GallerySection } from '../components/GallerySection';
import { TeamSection } from '../components/TeamSection';
import { BlogSection } from '../components/BlogSection';

export function HomePage() {
  return (
    <>
      <HeroCarousel />
      <AboutSection />
      <VehicleCarousel />
      <GallerySection />
      <TeamSection />
      <BlogSection />
    </>
  );
}
