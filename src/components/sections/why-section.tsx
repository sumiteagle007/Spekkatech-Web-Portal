import type { ReactNode } from "react";

import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Eyebrow, Section } from "@/components/ui/section";
import { reasons, type Reason } from "@/content/company";
import { cn } from "@/lib/utils";

const art: Record<Reason["key"], ReactNode> = {
  engineering: (
    <svg viewBox="0 0 280 120" className="h-full w-full" aria-hidden>
      <path d="M20 88h240" stroke="rgb(255 255 255 / 0.15)" />
      <path d="M36 88V40h48v48M100 88V28h56v60M172 88V52h72v36" fill="none" stroke="#5ccbe0" strokeWidth="1.5" />
      <circle cx="60" cy="40" r="4" fill="#82a8ff" />
      <circle cx="128" cy="28" r="4" fill="#5ccbe0" />
    </svg>
  ),
  scalable: (
    <svg viewBox="0 0 200 160" className="h-full w-full" aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          x={28 + i * 10}
          y={28 + i * 22}
          width={144 - i * 20}
          height="28"
          rx="8"
          fill="none"
          stroke={i === 0 ? "#5ccbe0" : "rgb(255 255 255 / 0.28)"}
          strokeWidth="1.4"
        />
      ))}
    </svg>
  ),
  business: (
    <svg viewBox="0 0 200 120" className="h-full w-full" aria-hidden>
      <path d="M24 84C60 84 70 36 108 36h68" fill="none" stroke="#82a8ff" strokeWidth="1.6" />
      <path d="M24 36C60 36 70 84 108 84h68" fill="none" stroke="rgb(255 255 255 / 0.25)" strokeWidth="1.4" />
      <circle cx="176" cy="36" r="6" fill="#5ccbe0" />
      <circle cx="24" cy="84" r="5" fill="#ffffff" fillOpacity="0.7" />
    </svg>
  ),
  practices: (
    <svg viewBox="0 0 200 100" className="h-full w-full" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i}>
          <circle cx={28 + i * 36} cy="50" r="10" fill="#0b1220" stroke={i < 4 ? "#5ccbe0" : "rgb(255 255 255 / 0.3)"} strokeWidth="1.5" />
          {i < 4 && <path d={`M${38 + i * 36} 50h16`} stroke="rgb(255 255 255 / 0.3)" />}
        </g>
      ))}
    </svg>
  ),
  automation: (
    <svg viewBox="0 0 200 100" className="h-full w-full" aria-hidden>
      <path d="M24 50h152" stroke="rgb(255 255 255 / 0.18)" strokeWidth="1.4" />
      <path d="M24 50h152" stroke="#5ccbe0" strokeWidth="2.2" strokeLinecap="round" strokeDasharray="16 40" className="animate-dash motion-static" style={{ animationDirection: "reverse" }} />
      {[24, 74, 124, 176].map((x) => (
        <rect key={x} x={x - 12} y="38" width="24" height="24" rx="7" fill="#0f182a" stroke="#82a8ff" strokeWidth="1.3" />
      ))}
    </svg>
  ),
  security: (
    <svg viewBox="0 0 160 140" className="h-full w-full" aria-hidden>
      <path d="M80 18l48 18v32c0 28-20 48-48 58-28-10-48-30-48-58V36z" fill="none" stroke="#5ccbe0" strokeWidth="1.6" />
      <path d="M62 72l12 12 26-28" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  partnership: (
    <svg viewBox="0 0 220 100" className="h-full w-full" aria-hidden>
      <circle cx="78" cy="50" r="28" fill="none" stroke="#5ccbe0" strokeWidth="1.5" />
      <circle cx="142" cy="50" r="28" fill="none" stroke="#82a8ff" strokeWidth="1.5" />
      <circle cx="110" cy="50" r="6" fill="#ffffff" />
    </svg>
  ),
};

const span: Record<Reason["key"], string> = {
  engineering: "lg:col-span-7",
  scalable: "lg:col-span-5",
  business: "lg:col-span-4",
  practices: "lg:col-span-4",
  automation: "lg:col-span-4",
  security: "lg:col-span-5",
  partnership: "lg:col-span-7",
};

export function WhySection() {
  return (
    <Section tone="ink" id="why" labelledBy="why-heading" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 h-80 w-[32rem] rounded-full bg-brand-blue/15 blur-[120px]" />
        <div className="grid-lines absolute inset-0 opacity-60" />
      </div>
      <div className="container-x relative">
        <Reveal y={14}>
          <Eyebrow tone="dark" index="04">
            Why Spekka
          </Eyebrow>
        </Reveal>
        <SplitText
          as="h2"
          id="why-heading"
          text="Built on Intelligence. Driven by Innovation."
          highlight={["intelligence", "innovation"]}
          className="display-2 mt-6 max-w-4xl"
        />

        <Stagger as="ul" className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-12">
          {reasons.map((reason) => (
            <StaggerItem
              as="li"
              key={reason.key}
              className={cn(
                "group relative flex min-h-56 flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-ink-800 p-6 sm:p-7",
                span[reason.key],
              )}
            >
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 opacity-80 transition-opacity duration-500 group-hover:opacity-100">
                {art[reason.key]}
              </div>
              <div className="relative mt-auto pt-24">
                <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-white">{reason.title}</h3>
                <p className="mt-2.5 max-w-xl text-[0.9375rem] leading-relaxed text-fog">{reason.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
