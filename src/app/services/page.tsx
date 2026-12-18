import type { Metadata } from "next";
import { ServicesCarousel } from "@/components/ServicesCarousel";
import { PageHeader, PhotoBand } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Landing pages, business websites, redesigns, booking and payments, custom web apps, and support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Services"
        title="What I build"
        sub="Landing pages, business sites, web apps, and the tools that turn visitors into booked clients."
      />
      <ServicesCarousel title="Pick a service, or mix and match." showAll={false} />
      <PhotoBand
        photo="/photos/dev-monitors.jpg"
        alt="Developer writing code across two monitors"
        position="center 34%"
        title="Clean code. Fast replies. Sites that ship on time."
      />
    </>
  );
}
