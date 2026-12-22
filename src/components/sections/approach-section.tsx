"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";

import { Reveal, SplitText } from "@/components/motion/reveal";
import { Eyebrow, Section } from "@/components/ui/section";
import { approach } from "@/content/company";

export function ApproachSection() {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.45"] });
  const progress = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <Section id="approach" labelledBy="approach-heading">
      <div className="container-x">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Reveal y={14}>
              <Eyebrow index="05">Our approach</Eyebrow>
            </Reveal>
            <SplitText as="h2" id="approach-heading" text="Five stages. One continuous path." className="display-2 mt-6 text-ink" />
          </div>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="lede text-brand-slate">
              Every engagement moves through the same sequence, from understanding the problem to improving what was
              delivered.
            </p>
          </Reveal>
        </div>

        {/* Desktop: horizontal journey */}
        <div className="relative mt-16 hidden lg:block">
          <div className="absolute top-[1.15rem] right-0 left-0 h-px bg-line" aria-hidden />
          <motion.div
            aria-hidden
            className="absolute top-[1.15rem] left-0 h-px origin-left bg-linear-to-r from-brand-teal to-brand-blue"
            style={{ scaleX: reduce ? 1 : progress, width: "100%" }}
          />
          <ol ref={ref} className="grid grid-cols-5 gap-6">
            {approach.map((stage, i) => (
              <li key={stage.number} className="relative pt-10">
                <span className="absolute top-0 left-0 flex size-9 items-center justify-center rounded-full border border-line bg-white font-mono text-[0.6875rem] tracking-[0.12em] text-ink">
                  {stage.number}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-ink">{stage.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-slate">{stage.text}</p>
                <ul className="mt-4 space-y-1.5">
                  {stage.activities.map((activity) => (
                    <li key={activity} className="text-sm text-ink/80">
                      {activity}
                    </li>
                  ))}
                </ul>
                <span className="sr-only">
                  Stage {i + 1} of {approach.length}
                </span>
              </li>
            ))}
          </ol>
        </div>

        {/* Mobile and tablet: vertical timeline */}
        <ol className="relative mt-12 space-y-0 border-l border-line pl-8 lg:hidden">
          {approach.map((stage) => (
            <li key={stage.number} className="relative pb-10 last:pb-0">
              <span className="absolute top-0 -left-[2.55rem] flex size-9 items-center justify-center rounded-full border border-line bg-white font-mono text-[0.6875rem] tracking-[0.12em] text-ink">
                {stage.number}
              </span>
              <h3 className="font-display text-xl font-semibold tracking-[-0.03em] text-ink">{stage.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-brand-slate">{stage.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {stage.activities.map((activity) => (
                  <li key={activity} className="rounded-full bg-mist px-3 py-1 text-sm text-ink">
                    {activity}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}
