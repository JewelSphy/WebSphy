import type { Metadata } from "next";
import { PageHeader, PricingSection } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Portfolio, business website, and custom web app packages. Every project gets its own quote.",
};

export default function PricingPage() {
  return (
    <>
      <PageHeader
        eyebrow="Pricing"
        title="Packages built around you"
        sub="Every project gets its own quote. Starting points below."
      />
      <PricingSection eyebrow="Packages" />
    </>
  );
}
