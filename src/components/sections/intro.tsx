import type { ReactNode } from "react";

import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/reveal";
import { ScrollText } from "@/components/motion/scroll-text";
import { TextLink } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { intro, pillars, type Pillar } from "@/content/company";

const pillarArt: Record<Pillar["key"], ReactNode> = {
  innovation: (
    <>
      {[10, 19, 28].map((r, i) => (
        <circle
          key={r}
          cx="36"
          cy="36"
          r={r}
          stroke="url(#pillar-grad)"
          strokeWidth="1.5"
          opacity={1 - i * 0.28}
          className="animate-pulse-soft motion-static"
          style={{ animationDelay: `${i * 0.5}s` }}
        />
      ))}
      <circle cx="36" cy="36" r="4" fill="#1e5eff" />
    </>
  ),
  engineering: (
    <>
      <rect x="8" y="8" width="56" height="56" rx="10" stroke="#ffffff" strokeOpacity="0.18" strokeWidth="1.5" />
      <rect x="18" y="18" width="36" height="36" rx="7" stroke="url(#pillar-grad)" strokeWidth="1.5" />
      <rect x="29" y="29" width="14" height="14" rx="4" fill="#0e7490" />
      <path d="M36 2v10M36 60v10M2 36h10M60 36h10" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
    </>
  ),
  transformation: (
    <>
      <rect x="6" y="26" width="34" height="34" rx="7" stroke="#ffffff" strokeOpacity="0.22" strokeWidth="1.5" />
      <circle cx="46" cy="26" r="20" stroke="url(#pillar-grad)" strokeWidth="1.5" />
      <path d="M22 44l14-14M36 40V30H26" stroke="#82a8ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
};

export function Intro({ showLink = true }: { showLink?: boolean }) {
  return (
    <Section id="company" labelledBy="intro-heading">
      <div className="container-x grid gap-y-8 lg:grid-cols-12 lg:gap-x-6">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal y={8}>
              <Eyebrow>{intro.eyebrow}</Eyebrow>
            </Reveal>
            <SplitText as="h2" id="intro-heading" text={intro.headline} className="display-2 mt-6" />
            <Reveal delay={0.15}>
              <p className="mt-6 max-w-md text-[16px] leading-6 text-fg-secondary">{intro.body}</p>
            </Reveal>
            {showLink && (
              <Reveal delay={0.25}>
                <TextLink href="/about" className="mt-6">
                  About Spekka
                </TextLink>
              </Reveal>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <ScrollText text={intro.statement} className="type-title text-fg" />

          <svg width="0" height="0" aria-hidden className="absolute">
            <defs>
              <linearGradient id="pillar-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#0e7490" />
                <stop offset="1" stopColor="#1e5eff" />
              </linearGradient>
            </defs>
          </svg>

          <Stagger as="ol" className="mt-8">
            {pillars.map((pillar, i) => (
              <StaggerItem
                as="li"
                key={pillar.key}
                className="glass-1 group mb-4 grid grid-cols-[auto_1fr] items-start gap-x-4 gap-y-2 rounded-2xl p-6 last:mb-0 sm:grid-cols-[48px_1fr_auto] sm:gap-x-6"
              >
                <span className="pt-1 type-label tabular-nums text-fg-secondary">0{i + 1}</span>
                <div>
                  <h3 className="type-title">{pillar.title}</h3>
                  <p className="mt-2 max-w-md text-[16px] leading-6 text-fg-secondary">{pillar.text}</p>
                </div>
                <svg
                  viewBox="0 0 72 72"
                  fill="none"
                  aria-hidden
                  className="col-start-2 size-16 transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105 sm:col-start-3"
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
