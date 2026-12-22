"use client";

import { motion, useInView, useReducedMotion, type Variants } from "motion/react";
import { Fragment, useRef, type ElementType, type ReactNode } from "react";

import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its children into place the first time they enter the viewport. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 28,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: "div" | "li" | "section" | "article" | "span";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      data-reveal
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
}

const groupVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  const reduce = useReducedMotion();
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp
      className={className}
      variants={groupVariants}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
    >
      {children}
    </Comp>
  );
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const Comp = motion[as] as typeof motion.div;
  return (
    <Comp data-reveal className={className} variants={itemVariants}>
      {children}
    </Comp>
  );
}

/**
 * Editorial headline animation: each word rises out of a clipped line.
 * The full sentence is exposed to assistive technology via aria-label.
 */
export function SplitText({
  text,
  id,
  as: Tag = "h2",
  className,
  delay = 0,
  immediate = false,
  highlight,
  highlightClassName = "text-gradient",
}: {
  text: string;
  id?: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  /** Animate on mount instead of on scroll (used above the fold). */
  immediate?: boolean;
  /** Words (matched case-insensitively, punctuation ignored) to render with the highlight class. */
  highlight?: string[];
  highlightClassName?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  const active = immediate || inView;
  const words = text.split(" ");
  const marks = new Set((highlight ?? []).map((w) => w.toLowerCase()));

  return (
    <Tag ref={ref} id={id} className={className} aria-label={text}>
      {words.map((word, i) => {
        const bare = word.toLowerCase().replace(/[^a-z0-9']/g, "");
        return (
          <Fragment key={`${word}-${i}`}>
            <span aria-hidden className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
              <motion.span
                className={cn("inline-block will-change-transform", marks.has(bare) && highlightClassName)}
                initial={reduce ? false : { y: "108%" }}
                animate={active ? { y: "0%" } : undefined}
                transition={{ duration: 1.05, ease: EASE, delay: delay + i * 0.055 }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </Tag>
  );
}
