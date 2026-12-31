import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  index,
  className,
}: {
  children: ReactNode;
  index?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-2 text-sky", className)}>
      <span aria-hidden className="h-px w-8 bg-linear-to-r from-current to-transparent" />
      {index && <span className="tabular-nums text-fg-secondary">{index}</span>}
      <span>{children}</span>
    </p>
  );
}

export function Section({
  id,
  className,
  children,
  labelledBy,
}: {
  id?: string;
  tone?: "white" | "mist" | "ink";
  className?: string;
  children: ReactNode;
  labelledBy?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("on-dark relative py-16 text-fg md:py-20", className)}
    >
      {children}
    </section>
  );
}
