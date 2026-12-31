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
    <section className="on-dark relative overflow-hidden pt-32 pb-16 text-fg md:pt-40 md:pb-16">
      <div className="container-x relative">
        <Reveal y={12}>
          <Eyebrow>{eyebrow}</Eyebrow>
        </Reveal>
        <SplitText as="h1" immediate text={title} className="display-2 mt-6 max-w-4xl" />
        <Reveal delay={0.2}>
          <p className="lede mt-6 max-w-2xl text-fg-secondary">{lede}</p>
        </Reveal>
        {children}
      </div>
    </section>
  );
}
