"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useState, type CSSProperties } from "react";

import { SolutionGlyph } from "@/components/icons/solution-glyph";
import { Arrow, TextLink } from "@/components/ui/cta";
import { StatusTag } from "@/components/ui/status-tag";
import type { Solution } from "@/content/solutions";
import { cn } from "@/lib/utils";

/**
 * Solutions index.
 *
 * Desktop: an editorial list on the left drives a sticky preview stage on the
 * right. Hovering or focusing a row previews it, clicking opens the detail page.
 * Touch: each row is a self-contained link with its summary inline.
 */
export function SolutionsExplorer({ solutions }: { solutions: Solution[] }) {
  const [activeSlug, setActiveSlug] = useState(solutions[0].slug);
  const active = solutions.find((s) => s.slug === activeSlug) ?? solutions[0];

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
      <ol className="border-t border-ink/10 lg:col-span-7">
        {solutions.map((solution, i) => {
          const isActive = solution.slug === active.slug;
          return (
            <li key={solution.slug} className="border-b border-ink/10">
              <Link
                href={`/solutions/${solution.slug}`}
                onMouseEnter={() => setActiveSlug(solution.slug)}
                onFocus={() => setActiveSlug(solution.slug)}
                className={cn(
                  "group/link relative grid grid-cols-[2.25rem_1fr_auto] items-center gap-x-3 py-5 transition-colors duration-300 sm:grid-cols-[3rem_2.75rem_1fr_auto] sm:gap-x-4 lg:py-[1.35rem]",
                )}
                style={{ "--glyph-accent": "#1e5eff" } as CSSProperties}
              >
                <span
                  aria-hidden
                  className={cn(
                    "absolute inset-y-0 -left-4 hidden w-[3px] origin-top rounded-full bg-linear-to-b from-brand-teal to-brand-blue transition-transform duration-500 ease-out-expo lg:block",
                    isActive ? "scale-y-100" : "scale-y-0",
                  )}
                />
                <span className="font-mono text-xs tracking-[0.14em] text-brand-slate">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "hidden size-11 items-center justify-center rounded-xl border transition-colors duration-300 sm:flex",
                    isActive ? "border-brand-blue/30 bg-white text-ink lg:shadow-sm" : "border-ink/10 bg-white text-ink",
                  )}
                >
                  <SolutionGlyph name={solution.icon} className="size-6" />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <span
                      className={cn(
                        "font-display text-[1.125rem] leading-snug font-semibold tracking-[-0.025em] transition-colors duration-300 sm:text-[1.3rem]",
                        isActive ? "text-ink" : "text-ink lg:text-ink/55",
                      )}
                    >
                      {solution.title}
                    </span>
                    <StatusTag status={solution.status} />
                  </span>
                  <span className="mt-1.5 block text-[0.9375rem] leading-relaxed text-brand-slate lg:hidden">
                    {solution.summary}
                  </span>
                  <span className="sr-only">. Learn more</span>
                </span>
                <span
                  className={cn(
                    "flex size-9 items-center justify-center rounded-full border transition-all duration-300",
                    isActive
                      ? "border-transparent bg-ink text-white"
                      : "border-ink/12 text-ink lg:border-transparent lg:text-ink/30",
                  )}
                >
                  <Arrow />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      {/* Preview stage (desktop only, decorative duplicate of the active row) */}
      <div className="hidden lg:col-span-5 lg:block" aria-hidden>
        <div className="sticky top-28">
          <div className="on-dark edge-glow relative overflow-hidden rounded-[2rem] bg-ink text-white shadow-[0_40px_80px_-40px_rgb(11_18_32/0.6)]">
            <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(90%_70%_at_50%_20%,#000,transparent)]" />
            <div className="absolute -top-24 right-[-20%] size-80 rounded-full bg-brand-blue/35 blur-[90px]" />
            <div className="absolute top-20 -left-24 size-72 rounded-full bg-brand-teal/40 blur-[90px]" />

            <div className="relative flex h-60 items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(6px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  exit={{ opacity: 0, scale: 1.06, filter: "blur(6px)" }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="relative"
                  style={{ "--glyph-accent": "#5ccbe0" } as CSSProperties}
                >
                  <div className="absolute inset-0 -m-6 rounded-full bg-aqua/15 blur-2xl" />
                  <SolutionGlyph name={active.icon} draw strokeWidth={0.9} className="relative size-36 text-white" />
                </motion.div>
              </AnimatePresence>
              <span className="absolute top-6 left-7 font-mono text-[0.6875rem] tracking-[0.2em] text-fog uppercase">
                {String(solutions.indexOf(active) + 1).padStart(2, "0")} / {String(solutions.length).padStart(2, "0")}
              </span>
              <StatusTag status={active.status} tone="dark" className="absolute top-5 right-6" />
            </div>

            <div className="relative border-t border-white/10 p-8">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="min-h-[17.5rem]"
                >
                  <p className="font-display text-2xl leading-tight font-semibold tracking-[-0.03em]">{active.title}</p>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-fog">{active.summary}</p>
                  <ul className="mt-6 grid gap-2.5">
                    {active.focus.map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-white/85">
                        <span className="size-1 shrink-0 rotate-45 bg-aqua" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={`/solutions/${active.slug}`} tone="dark" className="mt-7" tabIndex={-1}>
                    Learn more
                  </TextLink>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
