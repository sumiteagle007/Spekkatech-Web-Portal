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
            <Reveal y={8}>
              <Eyebrow index="05">Our approach</Eyebrow>
            </Reveal>
            <SplitText as="h2" id="approach-heading" text="Five stages. One continuous path." className="display-2 mt-6" />
          </div>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <p className="lede text-fg-secondary">
              Every engagement moves through the same sequence, from understanding the problem to improving what was
              delivered.
            </p>
          </Reveal>
        </div>

        <div className="relative mt-12 hidden lg:block">
          <div className="absolute top-4 right-0 left-0 h-px bg-white/8" aria-hidden />
          <motion.div
            aria-hidden
            className="absolute top-4 left-0 h-px origin-left bg-linear-to-r from-brand-teal to-brand-blue"
            style={{ scaleX: reduce ? 1 : progress, width: "100%" }}
          />
          <ol ref={ref} className="grid grid-cols-5 gap-6">
            {approach.map((stage, i) => (
              <li key={stage.number} className="relative pt-10">
                <span className="absolute top-0 left-0 flex size-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.08] type-label tabular-nums text-fg">
                  {stage.number}
                </span>
                <h3 className="type-title">{stage.title}</h3>
                <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{stage.text}</p>
                <ul className="mt-4 space-y-2">
                  {stage.activities.map((activity) => (
                    <li key={activity} className="text-[16px] leading-6 text-fg">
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

        <ol className="relative mt-8 space-y-0 border-l border-white/8 pl-8 lg:hidden">
          {approach.map((stage) => (
            <li key={stage.number} className="relative pb-8 last:pb-0">
              <span className="absolute top-0 -left-12 flex size-8 items-center justify-center rounded-lg border border-white/15 bg-canvas type-label tabular-nums text-fg">
                {stage.number}
              </span>
              <h3 className="type-title">{stage.title}</h3>
              <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{stage.text}</p>
              <ul className="mt-2 flex flex-wrap gap-2">
                {stage.activities.map((activity) => (
                  <li key={activity} className="rounded-lg bg-white/[0.04] px-2 py-2 text-[16px] leading-6 text-fg">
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
