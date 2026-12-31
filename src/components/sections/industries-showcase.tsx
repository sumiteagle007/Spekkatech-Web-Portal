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
      <div className="hidden h-[480px] gap-2 lg:flex">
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
                "relative min-h-12 overflow-hidden rounded-2xl text-left transition-[flex] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]",
                open ? "flex-[3.4]" : "flex-[0.72]",
              )}
              style={{ background: `linear-gradient(165deg, ${industry.tone.from}, ${industry.tone.to})` }}
            >
              <div className="absolute inset-0 opacity-80">
                <IndustryArt name={industry.art} color={industry.tone.accent} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-canvas/80 via-canvas/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="type-label tabular-nums text-fg-secondary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <p
                  className={cn(
                    "mt-2 font-display font-semibold tracking-[-0.01em] text-fg",
                    open ? "text-[20px] leading-7" : "text-[16px] leading-6 [writing-mode:vertical-rl] rotate-180",
                  )}
                >
                  {industry.name}
                </p>
                {open && (
                  <p className="mt-2 max-w-sm text-[16px] leading-6 text-fg-secondary">{industry.headline}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-6 hidden items-start justify-between gap-8 lg:flex">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="type-title">{current.name}</h3>
            <StatusTag status={current.status} />
          </div>
          <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{current.text}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {current.focus.map((item) => (
              <li key={item} className="rounded-lg border border-white/8 bg-white/[0.04] px-2 py-2 text-[16px] leading-6 text-fg">
                {item}
              </li>
            ))}
          </ul>
        </div>
        <TextLink href={`/industries#${current.slug}`}>View industry</TextLink>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {industries.map((industry, i) => (
          <li key={industry.slug} id={`m-${industry.slug}`}>
            <a
              href={`/industries#${industry.slug}`}
              className="relative block min-h-48 overflow-hidden rounded-2xl p-4"
              style={{ background: `linear-gradient(165deg, ${industry.tone.from}, ${industry.tone.to})` }}
            >
              <div className="absolute inset-0 opacity-70">
                <IndustryArt name={industry.art} color={industry.tone.accent} />
              </div>
              <div className="absolute inset-0 bg-linear-to-t from-canvas/85 via-canvas/20 to-transparent" />
              <div className="relative flex h-full min-h-48 flex-col justify-end">
                <div className="flex items-center justify-between gap-2">
                  <p className="type-label tabular-nums text-fg-secondary">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <StatusTag status={industry.status} />
                </div>
                <p className="mt-2 type-title">{industry.name}</p>
                <p className="mt-1 text-[16px] leading-6 text-fg-secondary">{industry.headline}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
