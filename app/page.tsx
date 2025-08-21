import { HeroSection } from '@/components/home/hero-section';
import { ServicesPreview } from '@/components/home/services-preview';
import { Testimonials } from '@/components/home/testimonials';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesPreview />
      <Testimonials />
    </>
  );
}