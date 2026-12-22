import type { ReactNode } from "react";

import { Reveal, SplitText } from "@/components/motion/reveal";
import { Eyebrow } from "@/components/ui/section";

export function PageHero({
  eyebrow,
  title,
  lede,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  children?: ReactNode;
}) {
  return (
    <section className="on-dark relative overflow-hidden bg-ink pt-36 pb-16 text-white sm:pt-40 sm:pb-20">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-0 right-0 h-80 w-[36rem] rounded-full bg-brand-blue/25 blur-[120px]" />
        <div className="absolute bottom-0 left-0 h-64 w-[28rem] rounded-full bg-brand-teal/25 blur-[110px]" />
        <div className="grid-lines absolute inset-0 opacity-70" />
      </div>
      <div className="container-x relative">
        <Reveal y={12}>
          <Eyebrow tone="dark">{eyebrow}</Eyebrow>
        </Reveal>
        <SplitText as="h1" immediate text={title} className="display-2 mt-6 max-w-4xl" />
        <Reveal delay={0.2}>
          <p className="lede mt-6 max-w-2xl text-fog">{lede}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
