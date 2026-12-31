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
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-6">
      <ol className="lg:col-span-7">
        {solutions.map((solution, i) => {
          const isActive = solution.slug === active.slug;
          return (
            <li key={solution.slug} className="mb-2 last:mb-0">
              <Link
                href={`/solutions/${solution.slug}`}
                onMouseEnter={() => setActiveSlug(solution.slug)}
                onFocus={() => setActiveSlug(solution.slug)}
                className={cn(
                  "glass-1 group/link relative grid min-h-12 grid-cols-[32px_1fr_auto] items-center gap-x-4 rounded-2xl px-4 py-4 transition-colors duration-[180ms] sm:grid-cols-[48px_48px_1fr_auto]",
                )}
                style={{ "--glyph-accent": "#82a8ff" } as CSSProperties}
              >
                <span className="type-label tabular-nums text-fg-secondary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={cn(
                    "hidden size-12 items-center justify-center rounded-lg border transition-colors duration-[180ms] sm:flex",
                    isActive ? "border-sky/40 bg-white/[0.08] text-fg" : "border-white/8 bg-white/[0.04] text-fg",
                  )}
                >
                  <SolutionGlyph name={solution.icon} className="size-6" />
                </span>
                <span className="min-w-0">
                  <span className="flex flex-wrap items-center gap-x-2 gap-y-2">
                    <span
                      className={cn(
                        "type-title transition-colors duration-[180ms]",
                        isActive ? "text-fg" : "text-fg lg:text-fg-secondary",
                      )}
                    >
                      {solution.title}
                    </span>
                    <StatusTag status={solution.status} />
                  </span>
                  <span className="mt-2 block text-[16px] leading-6 text-fg-secondary lg:hidden">
                    {solution.summary}
                  </span>
                  <span className="sr-only">. Learn more</span>
                </span>
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-lg border transition-all duration-[180ms]",
                    isActive
                      ? "border-transparent bg-brand-blue text-white"
                      : "border-white/15 text-fg-secondary",
                  )}
                >
                  <Arrow />
                </span>
              </Link>
            </li>
          );
        })}
      </ol>

      <div className="hidden lg:col-span-5 lg:block" aria-hidden>
        <div className="sticky top-32">
          <div className="glass-2 relative overflow-hidden rounded-2xl text-fg">
            <div className="relative flex h-48 items-center justify-center">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.04 }}
                  transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                  className="relative"
                  style={{ "--glyph-accent": "#5ccbe0" } as CSSProperties}
                >
                  <SolutionGlyph name={active.icon} draw strokeWidth={1.5} className="relative size-24 text-white" />
                </motion.div>
              </AnimatePresence>
              <span className="absolute top-6 left-6 type-label tabular-nums text-fg-secondary">
                {String(solutions.indexOf(active) + 1).padStart(2, "0")} / {String(solutions.length).padStart(2, "0")}
              </span>
              <StatusTag status={active.status} className="absolute top-6 right-6" />
            </div>

            <div className="relative p-6">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={active.slug}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.18, ease: [0.2, 0.8, 0.2, 1] }}
                  className="min-h-64"
                >
                  <p className="type-title">{active.title}</p>
                  <p className="mt-4 text-[16px] leading-6 text-fg-secondary">{active.summary}</p>
                  <ul className="mt-6 grid gap-2">
                    {active.focus.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-[16px] leading-6 text-fg">
                        <span className="size-1 shrink-0 rotate-45 bg-aqua" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <TextLink href={`/solutions/${active.slug}`} className="mt-6" tabIndex={-1}>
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
