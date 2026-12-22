import type { ReactNode } from "react";

import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ScrollText } from "@/components/motion/scroll-text";
import { TextLink } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { intro, pillars, type Pillar } from "@/content/company";

const pillarArt: Record<Pillar["key"], ReactNode> = {
  // Innovation: a signal expanding from a single point.
  innovation: (
    <>
      {[10, 19, 28].map((r, i) => (
        <circle
          key={r}
          cx="36"
          cy="36"
          r={r}
          stroke="url(#pillar-grad)"
          strokeWidth="1.4"
          opacity={1 - i * 0.28}
          className="animate-pulse-soft motion-static"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
      <circle cx="36" cy="36" r="4" fill="#1e5eff" />
    </>
  ),
  // Engineering excellence: nested, measured geometry.
  engineering: (
    <>
      <rect x="8" y="8" width="56" height="56" rx="10" stroke="#0b1220" strokeOpacity="0.18" strokeWidth="1.4" />
      <rect x="18" y="18" width="36" height="36" rx="7" stroke="url(#pillar-grad)" strokeWidth="1.6" />
      <rect x="29" y="29" width="14" height="14" rx="4" fill="#0e7490" />
      <path d="M36 2v10M36 60v10M2 36h10M60 36h10" stroke="#0b1220" strokeOpacity="0.35" strokeWidth="1.4" strokeLinecap="round" />
    </>
  ),
  // Business transformation: one form becoming another.
  transformation: (
    <>
      <rect x="6" y="26" width="34" height="34" rx="7" stroke="#0b1220" strokeOpacity="0.22" strokeWidth="1.4" />
      <circle cx="46" cy="26" r="20" stroke="url(#pillar-grad)" strokeWidth="1.6" />
      <path d="M22 44l14-14M36 40V30H26" stroke="#1e5eff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export function Intro({ showLink = true }: { showLink?: boolean }) {
  return (
    <Section id="company" labelledBy="intro-heading">
      <div className="container-x grid gap-y-14 lg:grid-cols-12 lg:gap-x-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal y={14}>
              <Eyebrow>{intro.eyebrow}</Eyebrow>
            </Reveal>
            <SplitText as="h2" id="intro-heading" text={intro.headline} className="display-2 mt-6 text-ink" />
            <Reveal delay={0.15}>
              <p className="mt-7 max-w-md text-[1.0625rem] leading-relaxed text-brand-slate">{intro.body}</p>
            </Reveal>
            {showLink && (
              <Reveal delay={0.25}>
                <TextLink href="/about" className="mt-8">
                  About Spekka
                </TextLink>
              </Reveal>
            )}
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-10">
          <ScrollText
            text={intro.statement}
            className="font-display text-[clamp(1.55rem,1.9vw+1rem,2.6rem)] leading-[1.22] font-medium tracking-[-0.035em] text-ink"
          />

          <svg width="0" height="0" aria-hidden className="absolute">
            <defs>
              <linearGradient id="pillar-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#0e7490" />
                <stop offset="1" stopColor="#1e5eff" />
              </linearGradient>
            </defs>
          </svg>

          <Stagger as="ol" className="mt-16 border-t border-line lg:mt-20">
            {pillars.map((pillar, i) => (
              <StaggerItem
                as="li"
                key={pillar.key}
                className="group grid grid-cols-[auto_1fr] items-start gap-x-5 gap-y-3 border-b border-line py-8 transition-colors duration-500 sm:grid-cols-[3.5rem_1fr_auto] sm:gap-x-6 sm:py-10"
              >
                <span className="pt-1.5 font-mono text-xs tracking-[0.14em] text-brand-slate">0{i + 1}</span>
                <div>
                  <h3 className="display-3 text-ink">{pillar.title}</h3>
                  <p className="mt-3 max-w-md text-[1.0625rem] leading-relaxed text-brand-slate">{pillar.text}</p>
                </div>
                <svg
                  viewBox="0 0 72 72"
                  fill="none"
                  aria-hidden
                  className="col-start-2 size-16 transition-transform duration-700 ease-out-expo group-hover:scale-110 group-hover:rotate-6 sm:col-start-3 sm:size-[4.5rem]"
                >
                  {pillarArt[pillar.key]}
                </svg>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </Section>
  );
}
