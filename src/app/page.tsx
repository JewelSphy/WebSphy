import { ServicesCarousel } from "@/components/ServicesCarousel";
import {
  ContactSection,
  FeaturedBuild,
  Hero,
  PhotoBand,
  PricingSection,
  ProcessSection,
  Ticker,
} from "@/components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Ticker />
      <FeaturedBuild />
      <ServicesCarousel />
      <PhotoBand
        photo="/photos/dev-night.jpg"
        alt="Developer working on a laptop in a dark room, lit by the screen"
        position="center 18%"
        title="Clean code. Fast replies. Sites that ship on time."
      />
      <PricingSection />
      <ProcessSection />
      <ContactSection />
    </>
  );
}
