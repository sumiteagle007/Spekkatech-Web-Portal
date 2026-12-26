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

/** Internal review notes stay off public pages. */
export function ReviewNote({}: {
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return null;
}
