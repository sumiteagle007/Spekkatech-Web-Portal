import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "ghost-dark" | "outline" | "ink" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group/cta relative inline-flex h-12 min-h-12 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-lg px-4 text-[16px] leading-6 font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky active:scale-[0.98] disabled:pointer-events-none disabled:opacity-40 md:h-10 md:min-h-10";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-blue text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14)] hover:bg-[#3b74ff] active:bg-[#184fe0]",
  secondary:
    "border border-white/15 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14)] hover:border-white/25 hover:bg-white/[0.11] active:bg-white/[0.12]",
  light:
    "border border-white/15 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14)] hover:border-white/25 hover:bg-white/[0.11] active:bg-white/[0.12]",
  "ghost-dark":
    "border border-white/15 bg-white/[0.08] text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14)] hover:border-white/25 hover:bg-white/[0.11] active:bg-white/[0.12]",
  outline:
    "border border-white/15 bg-transparent text-white hover:border-white/25 hover:bg-white/[0.04] active:bg-white/[0.08]",
  ink: "bg-brand-blue text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14)] hover:bg-[#3b74ff] active:bg-[#184fe0]",
  ghost: "bg-transparent text-sky hover:bg-white/[0.04] hover:text-white active:bg-white/[0.08]",
};

const sizes: Record<Size, string> = {
  sm: "px-4",
  md: "px-6",
  lg: "px-6",
};

export function ctaClass({
  variant = "primary",
  size = "md",
  className,
}: { variant?: Variant; size?: Size; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

export function Arrow({ className }: { className?: string }) {
  return (
    <span aria-hidden className={cn("relative inline-block size-4 overflow-hidden", className)}>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute inset-0 size-4 transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/cta:translate-x-4 group-hover/link:translate-x-4"
      >
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute inset-0 size-4 -translate-x-4 transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/cta:translate-x-0 group-hover/link:translate-x-0"
      >
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Cta({
  variant,
  size,
  className,
  children,
  arrow = true,
  ...props
}: ComponentProps<typeof Link> & {
  variant?: Variant;
  size?: Size;
  arrow?: boolean;
  children: ReactNode;
}) {
  return (
    <Link className={ctaClass({ variant, size, className })} {...props}>
      <span>{children}</span>
      {arrow && <Arrow />}
    </Link>
  );
}

/** Inline text link with the same sliding arrow, used for "Learn more" interactions. */
export function TextLink({
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & { tone?: "light" | "dark" }) {
  return (
    <Link
      className={cn(
        "group/link inline-flex min-h-12 items-center gap-2 text-[16px] leading-6 font-medium tracking-[-0.01em] text-sky underline-offset-4 hover:underline md:min-h-10",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
