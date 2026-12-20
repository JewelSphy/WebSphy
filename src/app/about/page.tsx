import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader, ProcessSection } from "@/components/Sections";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.fullName}. You work directly with the developer, ${site.cert}.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About"
        title="You work directly with the developer."
        sub={`${site.fullName} is run by ${site.owner}. No handoffs, no account managers. The person on your first call is the person writing your code.`}
      />

      <section className="light section">
        <div className="section-inner grid gap-5 md:grid-cols-3">
          <div className="relative h-[380px] overflow-hidden rounded-md md:col-span-3">
            <Image
              src="/photos/laptop-outdoor.jpg"
              alt="Laptop open on a table outdoors, showing a website"
              fill
              sizes="(min-width: 1200px) 1200px, 100vw"
              className="object-cover object-[center_42%]"
            />
          </div>

          <div className="lift flex flex-col gap-3.5 rounded-md bg-light-ink p-8 text-ink">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold text-bg">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </span>
            <p className="mono text-xs uppercase tracking-widest text-gold">Certified</p>
            <h3 className="text-2xl font-bold tracking-tight">{site.cert}</h3>
            <p className="leading-relaxed text-ink-muted">Your site is set up on cloud hosting the right way: secure, fast, and built to grow.</p>
          </div>

          <div className="lift flex flex-col gap-3 rounded-md border border-light-line bg-white p-8">
            <h3 className="text-xl font-bold">Modern stack</h3>
            <p className="leading-relaxed text-light-muted">Next.js, React, TypeScript, and Tailwind, deployed on AWS or Vercel. Cal.com and Stripe for bookings and payments.</p>
          </div>

          <div className="lift flex flex-col gap-3 rounded-md border border-light-line bg-white p-8">
            <h3 className="text-xl font-bold">Yours to keep</h3>
            <p className="leading-relaxed text-light-muted">Your domain and code belong to you. Hosting is included in the monthly plans, and if you ever leave, I’ll help you move your site.</p>
          </div>
        </div>
      </section>

      <ProcessSection eyebrow="Process" />
    </>
  );
}
