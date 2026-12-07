import type { Metadata } from "next";
import { ContactSection, PageHeader } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Request a quote from ${site.fullName}. Send the form, call ${site.phone}, or email ${site.email}.`,
};

export default function ContactPage() {
  return (
    <>
      <PageHeader eyebrow="Contact" title="Let’s build something." sub="Send the form, call, or email. Whatever works for you." />
      <ContactSection eyebrow="Request a quote" />
    </>
  );
}
