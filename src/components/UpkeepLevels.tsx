"use client";

import { useState } from "react";
import { upkeepLevels } from "@/lib/site";

// One monthly plan card with a "What's this?" dropdown
function LevelCard({ level, index, open, onToggle }: { level: (typeof upkeepLevels)[number]; index: number; open: boolean; onToggle: () => void }) {
  return (
    <div className={`lift flex flex-col gap-2.5 rounded-[14px] border bg-light-ink p-[22px] text-ink ${level.featured ? "border-gold" : "border-line-strong"}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="mono text-[11px] text-ink-dim">LEVEL 0{index + 1}</span>
        {level.featured ? <span className="mono rounded-[5px] bg-gold px-[7px] py-[3px] text-[10px] text-bg">Most popular</span> : null}
      </div>
      <h4 className="text-xl font-bold">{level.name}</h4>
      <p className="text-[13px] text-ink-muted">{level.for}</p>
      <p className="mt-0.5 text-[22px] font-bold tracking-tight text-gold">{level.price}</p>
      <ul className="mt-1 flex flex-col gap-2 border-t border-line-strong pt-3.5 text-[13px] text-[#c4c4cc]">
        {level.items.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="font-bold text-gold" aria-hidden="true">✓</span>
            {item}
          </li>
        ))}
      </ul>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="mt-1.5 flex min-h-11 items-center justify-between gap-2 rounded-lg border border-line-strong bg-bg px-3.5 text-[13px] font-semibold"
      >
        What’s this?
        <span className="text-sm text-gold" aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      {open ? <p className="rounded-lg bg-bg p-3.5 text-[13px] leading-relaxed text-[#c4c4cc]">{level.about}</p> : null}
    </div>
  );
}

// "Keep it running" monthly upkeep plans
export function UpkeepLevels() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="mt-16">
      <p className="eyebrow">Monthly upkeep</p>
      <h3 className="mt-3 text-3xl font-bold tracking-[-0.03em]">Keep it running</h3>
      <p className="prose-muted mb-7 mt-2.5">Pick a level. Every plan includes hosting, and you can move up or down anytime.</p>
      <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {upkeepLevels.map((level, i) => (
          <LevelCard
            key={level.name}
            level={level}
            index={i}
            open={openIndex === i}
            onToggle={() => setOpenIndex(openIndex === i ? null : i)}
          />
        ))}
      </div>
    </div>
  );
}
