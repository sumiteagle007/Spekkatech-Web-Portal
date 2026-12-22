import type { ReactNode } from "react";

import { site, type OfferingStatus } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Makes the difference between confirmed offerings and proposed categories
 * explicit. "Proposed" tags only render while `site.reviewMode` is on.
 */
export function StatusTag({
  status,
  tone = "light",
  className,
  labels,
}: {
  status: OfferingStatus;
  tone?: "light" | "dark";
  className?: string;
  labels?: Partial<Record<OfferingStatus, string>>;
}) {
  if (status === "proposed" && !site.reviewMode) return null;
  const label = labels?.[status] ?? (status === "available" ? "Available" : "Proposed");
  const available = status === "available";

  return (
    <span
      className={cn(
        "inline-flex h-6 shrink-0 items-center gap-1.5 rounded-full border px-2.5 font-mono text-[0.625rem] font-medium tracking-[0.14em] uppercase",
        tone === "light"
          ? available
            ? "border-brand-teal/25 bg-brand-teal/[0.07] text-brand-teal"
            : "border-ink/12 bg-white text-brand-slate"
          : available
            ? "border-aqua/35 bg-aqua/10 text-aqua"
            : "border-white/15 bg-white/[0.04] text-fog",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "size-1.5 rounded-full",
          available ? (tone === "light" ? "bg-brand-teal" : "bg-aqua") : "border border-current",
        )}
      />
      {label}
    </span>
  );
}

/** Short editorial note for reviewers. Hidden entirely when review mode is off. */
export function ReviewNote({
  children,
  tone = "light",
  className,
}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  if (!site.reviewMode) return null;
  return (
    <p
      className={cn(
        "flex items-start gap-2.5 text-[0.8125rem] leading-relaxed",
        tone === "light" ? "text-brand-slate" : "text-fog",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "mt-[0.4em] size-1.5 shrink-0 rounded-full border",
          tone === "light" ? "border-brand-slate" : "border-fog",
        )}
      />
      <span>{children}</span>
    </p>
  );
}
