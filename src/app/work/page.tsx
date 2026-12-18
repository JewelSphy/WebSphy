import type { Metadata } from "next";
import { FeaturedBuild, PageHeader } from "@/components/Sections";

export const metadata: Metadata = {
  title: "Work",
  description: "Real projects from JewelSphy Web Solutions, live and running.",
};

export default function WorkPage() {
  return (
    <>
      <PageHeader eyebrow="Work" title="Featured build" sub="Real projects, live and running." photo="/photos/design-monitor.jpg" />
      <FeaturedBuild />
    </>
  );
}
