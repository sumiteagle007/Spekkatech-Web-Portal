import type { ReactNode } from "react";

import { site, type OfferingStatus } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * Makes the difference between confirmed offerings and proposed categories
 * explicit. "Proposed" tags only render while `site.reviewMode` is on.
 */
export function StatusTag({
  status,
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
        "inline-flex h-6 shrink-0 items-center gap-2 rounded-lg border px-2 type-label",
        available
          ? "border-aqua/40 bg-aqua/10 text-aqua"
          : "border-white/15 bg-white/[0.04] text-fg-secondary",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("size-2 rounded-full", available ? "bg-aqua" : "border border-current")}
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
