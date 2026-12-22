import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "ghost-dark" | "outline" | "ink";
type Size = "sm" | "md" | "lg";

const base =
  "group/cta relative inline-flex shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-[-0.01em] whitespace-nowrap transition-[background-color,border-color,color,box-shadow,transform] duration-300 ease-out-expo active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-blue text-white shadow-[0_1px_0_rgb(255_255_255/0.25)_inset,0_10px_30px_-10px_rgb(30_94_255/0.7)] hover:bg-[#184fe0] hover:shadow-[0_1px_0_rgb(255_255_255/0.25)_inset,0_16px_40px_-10px_rgb(30_94_255/0.8)]",
  light: "bg-white text-ink hover:bg-mist",
  "ghost-dark":
    "border border-white/18 bg-white/[0.04] text-white backdrop-blur-sm hover:border-white/35 hover:bg-white/10",
  outline: "border border-ink/15 bg-white text-ink hover:border-ink/40",
  ink: "bg-ink text-white hover:bg-ink-700",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-[0.9375rem]",
  lg: "h-14 px-7 text-base",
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
        className="absolute inset-0 size-4 transition-transform duration-300 ease-out-expo group-hover/cta:translate-x-4 group-hover/link:translate-x-4"
      >
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <svg
        viewBox="0 0 16 16"
        fill="none"
        className="absolute inset-0 size-4 -translate-x-4 transition-transform duration-300 ease-out-expo group-hover/cta:translate-x-0 group-hover/link:translate-x-0"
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
  tone = "light",
  ...props
}: ComponentProps<typeof Link> & { tone?: "light" | "dark" }) {
  return (
    <Link
      className={cn(
        "group/link inline-flex items-center gap-2 text-[0.9375rem] font-medium tracking-[-0.01em] underline-offset-[6px] hover:underline",
        tone === "light" ? "text-brand-blue" : "text-aqua",
        className,
      )}
      {...props}
    >
      <span>{children}</span>
      <Arrow />
    </Link>
  );
}
