"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { serviceCards } from "@/lib/site";

const CARD_STEP = 380; // card width + gap

// Scroll the row one card left or right
function scrollRow(row: HTMLDivElement | null, dir: number) {
  if (row) row.scrollBy({ left: dir * CARD_STEP, behavior: "smooth" });
}

export function ServicesCarousel({ eyebrow = "02 / Services", title = "Everything you need to get online and get booked.", showAll = true }: { eyebrow?: string; title?: string; showAll?: boolean }) {
  const row = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const pages = 4;

  // Keep the numbered dots in sync with the scroll spot
  function onScroll() {
    const el = row.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setIndex(max > 0 ? Math.round((el.scrollLeft / max) * (pages - 1)) : 0);
  }

  function goTo(i: number) {
    const el = row.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    el.scrollTo({ left: (max * i) / (pages - 1), behavior: "smooth" });
  }

  return (
    <section className="light section">
      <div className="section-inner">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h2 className="mt-3.5 max-w-[640px] text-4xl font-bold tracking-[-0.04em] md:text-5xl">{title}</h2>
            <div className="accent-bar mt-5" />
          </div>
          <div className="flex items-center gap-2.5">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`mono min-h-11 min-w-11 border-b-2 text-sm ${i === index ? "border-gold text-light-ink" : "border-transparent text-light-muted"}`}
              >
                0{i + 1}
              </button>
            ))}
            <button type="button" onClick={() => scrollRow(row.current, -1)} aria-label="Previous" className="h-12 w-12 rounded-full border border-light-ink text-lg">
              ←
            </button>
            <button type="button" onClick={() => scrollRow(row.current, 1)} aria-label="Next" className="h-12 w-12 rounded-full bg-light-ink text-lg text-white">
              →
            </button>
          </div>
        </div>

        <div
          ref={row}
          onScroll={onScroll}
          className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none]"
        >
          {serviceCards.map((card) => (
            <article key={card.name} className="lift flex w-[300px] shrink-0 snap-start flex-col overflow-hidden rounded-md border border-light-line bg-white sm:w-[360px]">
              <div className="relative flex h-[150px] items-center justify-center bg-light-ink">
                <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={card.icon} />
                </svg>
                <span className="mono absolute left-3.5 top-3.5 bg-gold px-2 py-1 text-[11px] uppercase tracking-wide text-bg">{card.time}</span>
              </div>
              <div className="flex flex-col gap-2.5 p-6">
                <h3 className="text-xl font-bold tracking-tight">{card.name}</h3>
                <p className="leading-relaxed text-light-muted">{card.body}</p>
                <Link href="/contact" className="mt-2 text-sm font-bold text-light-ink">Request a quote →</Link>
              </div>
            </article>
          ))}
        </div>

        {showAll ? (
          <Link href="/services" className="mt-10 inline-block font-bold text-light-ink">All services →</Link>
        ) : null}
      </div>
    </section>
  );
}
