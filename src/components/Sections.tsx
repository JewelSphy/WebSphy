import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { UpkeepLevels } from "@/components/UpkeepLevels";
import { pricingPlans, site, steps } from "@/lib/site";

const techList = ["Next.js", "React", "TypeScript", "Tailwind CSS", "AWS", "Vercel", "Stripe", "Cal.com", "Resend", "SEO"];

// Gold check badge for the AWS cert
export function CertBadge() {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-line-strong bg-bg-elevated/80 py-2.5 pl-2.5 pr-4">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gold text-bg">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <span className="text-sm font-semibold">{site.cert}</span>
    </div>
  );
}

// One floating tile in the 3D hero
function Tile({ label, className, bg, fg, delay, size = 84 }: { label: string; className: string; bg: string; fg: string; delay: number; size?: number }) {
  return (
    <div className={`float absolute ${className}`} style={{ animationDelay: `${delay}s` }}>
      <div
        className="mono flex items-center justify-center rounded-2xl text-xl font-semibold shadow-[0_30px_40px_rgba(0,0,0,0.55)]"
        style={{ width: size, height: size, background: bg, color: fg }}
      >
        {label}
      </div>
    </div>
  );
}

// Tilted browser + phone mockups with floating tiles
function HeroScene() {
  return (
    <div aria-hidden="true" className="relative hidden h-[600px] min-w-0 flex-1 [perspective:1800px] lg:block">
      <div className="absolute left-[60px] top-10 h-[520px] w-[560px] [transform-style:preserve-3d] [transform:rotateX(52deg)_rotateZ(-34deg)]">
        <div className="absolute inset-0 overflow-hidden rounded-[18px] border border-line-strong bg-bg-elevated shadow-[0_60px_80px_rgba(0,0,0,0.6)]">
          <div className="flex h-[34px] items-center gap-1.5 border-b border-line-strong px-3.5">
            <span className="h-2 w-2 rounded-full bg-[#34343a]" />
            <span className="h-2 w-2 rounded-full bg-[#34343a]" />
            <span className="h-2 w-2 rounded-full bg-[#34343a]" />
          </div>
          <div className="flex flex-col gap-3.5 p-9">
            <div className="h-[30px] w-[70%] rounded bg-ink" />
            <div className="h-[30px] w-1/2 rounded bg-ink" />
            <div className="mt-2.5 h-2.5 w-4/5 rounded bg-[#3a3a40]" />
            <div className="h-2.5 w-[64%] rounded bg-[#3a3a40]" />
            <div className="mt-3 h-[34px] w-[140px] rounded bg-gold" />
            <div className="mt-5 grid grid-cols-3 gap-3">
              <div className="h-[110px] rounded-lg bg-bg-soft" />
              <div className="h-[110px] rounded-lg bg-bg-soft" />
              <div className="h-[110px] rounded-lg bg-bg-soft" />
            </div>
          </div>
        </div>
        <div className="absolute left-[330px] top-[210px] flex h-[360px] w-[190px] flex-col gap-2.5 rounded-[28px] border border-[#34343a] bg-[#0d0d10] px-4 py-6 shadow-[0_50px_60px_rgba(0,0,0,0.6)] [transform:translateZ(70px)]">
          <div className="mx-auto mb-3.5 h-1 w-[50px] rounded bg-line-strong" />
          <div className="h-4 w-[85%] rounded bg-ink" />
          <div className="h-4 w-[60%] rounded bg-ink" />
          <div className="mt-1.5 h-1.5 w-[90%] rounded bg-[#3a3a40]" />
          <div className="h-1.5 w-[70%] rounded bg-[#3a3a40]" />
          <div className="mt-2 h-6 w-[90px] rounded bg-gold" />
          <div className="mt-2.5 flex-1 rounded-[10px] bg-bg-soft" />
        </div>
        <Tile label="</>" className="left-10 top-[-60px] [transform:translateZ(160px)]" bg="var(--gold)" fg="#0a0a0b" delay={0} />
        <Tile label="TS" className="left-[-70px] top-[60px] [transform:translateZ(120px)]" bg="#2d5bd8" fg="#fff" delay={0.8} />
        <Tile label="JS" className="left-[-40px] top-[360px] [transform:translateZ(140px)]" bg="#1c1c21" fg="#ededed" delay={1.6} />
        <Tile label="AWS" className="left-[420px] top-[-40px] [transform:translateZ(190px)]" bg="#ededed" fg="#0a0a0b" delay={2.4} size={92} />
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="grid-bg relative overflow-hidden">
      <div className="section-inner relative flex flex-wrap items-center gap-8 px-5 pb-24 pt-20 md:px-8 lg:pt-24">
        <div className="relative z-10 min-w-0 flex-1 basis-[480px]">
          <p className="eyebrow fade-up">{site.fullName}</p>
          <h1 className="fade-up fade-up-delay-1 mt-5 text-5xl font-bold leading-[0.98] tracking-[-0.045em] md:text-7xl">
            Websites that look sharp and bring in clients.
          </h1>
          <p className="fade-up fade-up-delay-2 mt-7 max-w-[540px] text-lg leading-relaxed text-[#c4c4cc]">
            JewelSphy builds fast, modern websites and lightweight web apps for service businesses, founders, and personal brands. You work directly with the developer who builds it.
          </p>
          <div className="fade-up fade-up-delay-3 mt-10 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">Request a quote</Link>
            <Link href="/work" className="btn btn-ghost">See my work →</Link>
          </div>
          <div className="mt-8">
            <CertBadge />
          </div>
        </div>
        <HeroScene />
      </div>
    </section>
  );
}

// Gold strip with the tech stack scrolling
export function Ticker() {
  const items = [...techList, ...techList];
  return (
    <div aria-hidden="true" className="overflow-hidden border-t border-black bg-gold text-bg">
      <div className="ticker mono flex w-max gap-12 py-4 text-sm font-medium uppercase tracking-[0.08em]">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-12">
            {t}
            <span className="h-1.5 w-1.5 rotate-45 bg-bg" />
          </span>
        ))}
      </div>
    </div>
  );
}

// Big title block at the top of inner pages
export function PageHeader({ eyebrow, title, sub, photo }: { eyebrow: string; title: string; sub: string; photo?: string }) {
  return (
    <section className="grid-bg relative overflow-hidden border-b border-line">
      {photo ? (
        <>
          <Image src={photo} alt="" fill priority sizes="100vw" className="object-cover opacity-45" />
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(90deg,#0a0a0b_0%,rgba(10,10,11,0.85)_45%,rgba(10,10,11,0.3)_100%)]" />
        </>
      ) : null}
      <div className="section-inner relative px-5 pb-20 pt-24 md:px-8">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-[900px] text-5xl font-bold leading-none tracking-[-0.045em] md:text-7xl">{title}</h1>
        <div className="accent-bar mt-6" />
        <p className="mt-6 max-w-[620px] text-lg leading-relaxed text-[#c4c4cc]">{sub}</p>
      </div>
    </section>
  );
}

// Section heading: eyebrow, title, gold bar
export function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="mt-3.5 max-w-[700px] text-4xl font-bold tracking-[-0.04em] md:text-5xl">{title}</h2>
      <div className="accent-bar mt-5" />
    </div>
  );
}

export function FeaturedBuild() {
  const bars = [30, 42, 38, 55, 48, 62, 58, 44, 40, 52, 66, 72, 60, 48, 45, 58, 70, 64, 52, 46, 40, 50, 56, 48];
  return (
    <section className="section border-t border-line">
      <div className="section-inner">
        <SectionTitle eyebrow="01 / Work" title="Featured build" />
        <article className="mt-12 flex flex-wrap overflow-hidden rounded-[18px] border border-line bg-bg-elevated">
          <div className="flex flex-1 basis-[380px] flex-col gap-5 p-8 md:p-11">
            <p className="mono text-xs text-ink-dim">Web app · Monitoring dashboard</p>
            <h3 className="text-3xl font-semibold tracking-tight">LinuxWatch</h3>
            <p className="leading-relaxed text-ink-muted">
              Real-time server monitoring for Linux. Tracks system health from a clean web dashboard. Runs on an AWS EC2 Ubuntu server, with a public demo hosted on Vercel.
            </p>
            <div className="mono flex flex-wrap gap-2 text-xs text-ink-muted">
              {["AWS EC2", "Ubuntu", "Vercel"].map((t) => (
                <span key={t} className="rounded-md bg-bg-soft px-2.5 py-1">{t}</span>
              ))}
            </div>
            <a href="https://linuxwatch.vercel.app/" target="_blank" rel="noreferrer" className="mt-2 font-medium text-gold">
              View live demo →
            </a>
          </div>
          <div className="flex-1 basis-[480px] border-t border-line bg-[#0d0d0f] p-8 md:border-l md:border-t-0">
            <div role="img" aria-label="LinuxWatch dashboard preview" className="overflow-hidden rounded-xl border border-[#26262b] bg-[#141417]">
              <div className="flex items-center gap-1.5 border-b border-[#26262b] px-3.5 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#2e2e34]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2e2e34]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#2e2e34]" />
                <span className="mono ml-2.5 text-[11px] text-ink-dim">linuxwatch.vercel.app</span>
              </div>
              <div className="grid grid-cols-3 gap-3 p-5">
                {[["CPU", 38], ["Memory", 61], ["Disk", 24]].map(([label, pct]) => (
                  <div key={label} className="rounded-[10px] border border-[#26262b] p-3.5">
                    <p className="mono text-[11px] text-ink-dim">{label}</p>
                    <div className="mt-3.5 h-1.5 rounded bg-[#26262b]">
                      <div className="h-1.5 rounded bg-gold" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mx-5 mb-5 flex h-[150px] items-end gap-1.5 rounded-[10px] border border-[#26262b] p-3.5">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 rounded-sm bg-[#2e2e34]" style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

// Full-width photo with a headline on top
export function PhotoBand({ photo, alt, position, title }: { photo: string; alt: string; position: string; title: string }) {
  return (
    <section className="relative h-[480px] overflow-hidden border-t border-line md:h-[560px]">
      <Image src={photo} alt={alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: position }} />
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(0deg,rgba(10,10,11,0.95)_0%,rgba(10,10,11,0.2)_70%)]" />
      <div className="section-inner relative flex h-full flex-col justify-end px-5 pb-16 md:px-8 md:pb-[72px]">
        <h2 className="max-w-[800px] text-4xl font-bold leading-none tracking-[-0.04em] md:text-6xl">{title}</h2>
      </div>
    </section>
  );
}

export function PricingSection({ eyebrow = "03 / Pricing" }: { eyebrow?: string }) {
  return (
    <section className="light section">
      <div className="section-inner">
        <SectionTitle eyebrow={eyebrow} title="Every project gets its own quote." />
        <p className="prose-muted mt-5">Tell me what you need, and I’ll send a quote based on your pages, features, and scope.</p>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {pricingPlans.map((plan) => (
            <div
              key={plan.name}
              className={`lift flex flex-col gap-4 rounded-2xl border bg-white p-8 ${plan.featured ? "border-gold" : "border-light-line"}`}
            >
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xl font-semibold">{plan.name}</h3>
                {plan.featured ? (
                  <span className="mono rounded-md bg-gold px-2 py-1 text-[11px] text-bg">Most popular</span>
                ) : null}
              </div>
              <p className="text-sm text-light-muted">{plan.for}</p>
              <p className="mono text-xs text-light-muted">{plan.time} · {plan.price}</p>
              <ul className="mt-2 flex flex-col gap-2.5 border-t border-light-line pt-5 text-sm text-[#2e2e33]">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span className="font-bold text-gold-deep" aria-hidden="true">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
              <Link href="/contact" className="btn btn-dark mt-auto">Request a quote</Link>
            </div>
          ))}
        </div>
        <UpkeepLevels />
        <p className="mt-7 text-sm text-light-muted">
          Payment plans available. Your domain and business email are set up in your name, and hosting comes with every monthly plan.
        </p>
      </div>
    </section>
  );
}

export function ProcessSection({ eyebrow = "04 / Process" }: { eyebrow?: string }) {
  return (
    <section className="section border-t border-line">
      <div className="section-inner">
        <SectionTitle eyebrow={eyebrow} title="From first call to launch." />
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <div key={step.n} className="border-t border-line-strong pt-5">
              <p className="mono text-sm text-ink-dim">{step.n}</p>
              <h3 className="mt-3 text-lg font-semibold">{step.t}</h3>
              <p className="mt-2 leading-relaxed text-ink-muted">{step.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Form on the right, phone + email on the left
export function ContactSection({ eyebrow = "05 / Contact" }: { eyebrow?: string }) {
  return (
    <section className="section border-t border-line">
      <div className="section-inner flex flex-wrap items-start gap-16">
        <div className="min-w-0 flex-1 basis-[380px]">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-3.5 text-5xl font-bold leading-none tracking-[-0.04em] md:text-6xl">Have a project in mind?</h2>
          <p className="prose-muted mt-5 max-w-[440px]">Tell me what you need. I’ll reply with next steps and a quote.</p>
          <div className="mt-9 flex flex-col gap-3.5 border-t border-line pt-7">
            <p className="mono text-xs uppercase tracking-widest text-ink-dim">Prefer to talk?</p>
            <a href={site.phoneHref} className="text-2xl font-bold tracking-tight">{site.phone}</a>
            <a href={site.emailHref} className="text-ink-muted hover:text-white">{site.email}</a>
          </div>
        </div>
        <div className="min-w-0 flex-1 basis-[520px]">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
