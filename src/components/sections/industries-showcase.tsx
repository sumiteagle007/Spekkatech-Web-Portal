"use client";

import { useState } from "react";

import { IndustryArt } from "@/components/icons/industry-art";
import { TextLink } from "@/components/ui/cta";
import { StatusTag } from "@/components/ui/status-tag";
import type { Industry } from "@/content/industries";
import { cn } from "@/lib/utils";

export function IndustriesShowcase({ industries }: { industries: Industry[] }) {
  const [active, setActive] = useState(0);
  const current = industries[active];

  return (
    <div>
      {/* Desktop: expanding panels */}
      <div className="hidden h-[34rem] gap-2 lg:flex">
        {industries.map((industry, i) => {
          const open = i === active;
          return (
            <button
              key={industry.slug}
              type="button"
              aria-pressed={open}
              aria-label={`${industry.name}. ${industry.headline}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={cn(
                "relative overflow-hidden rounded-[1.5rem] text-left transition-[flex] duration-700 ease-out-expo",
                open ? "flex-[3.4]" : "flex-[0.72]",
              )}
              style={{ background: `linear-gradient(165deg, ${industry.tone.from}, ${industry.tone.to})` }}
            >
              <div className="absolute inset-0 opacity-80">
                <IndustryArt name={industry.art} color={industry.tone.accent} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <p className="font-mono text-[0.625rem] tracking-[0.16em] text-white/70 uppercase">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p
                  className={cn(
                    "mt-2 font-display font-semibold tracking-[-0.03em] text-white",
                    open ? "text-2xl" : "text-base [writing-mode:vertical-rl] rotate-180",
                  )}
                >
                  {industry.name}
                </p>
                {open && (
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/80">{industry.headline}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 hidden items-start justify-between gap-8 lg:flex">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-3">
            <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">{current.name}</h3>
            <StatusTag status={current.status} />
          </div>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-brand-slate">{current.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {current.focus.map((item) => (
              <li key={item} className="rounded-full border border-line bg-white px-3 py-1 text-sm text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <TextLink href={`/industries#${current.slug}`}>View industry</TextLink>
      </div>

      {/* Tablet and mobile: stacked panels */}
      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {industries.map((industry, i) => (
          <li key={industry.slug} id={`m-${industry.slug}`}>
            <a
              href={`/industries#${industry.slug}`}
              className="relative block min-h-56 overflow-hidden rounded-[1.5rem] p-5"
              style={{ background: `linear-gradient(165deg, ${industry.tone.from}, ${industry.tone.to})` }}
            >
              <div className="absolute inset-0 opacity-70">
                <IndustryArt name={industry.art} color={industry.tone.accent} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-ink/85 via-ink/20 to-transparent" />
              <div className="relative flex h-full min-h-48 flex-col justify-end">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[0.625rem] tracking-[0.16em] text-white/70 uppercase">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <StatusTag status={industry.status} tone="dark" />
                </div>
                <p className="mt-2 font-display text-xl font-semibold tracking-[-0.03em] text-white">{industry.name}</p>
                <p className="mt-1 text-sm text-white/80">{industry.headline}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
