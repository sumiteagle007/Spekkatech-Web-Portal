import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  index,
  tone = "light",
  className,
}: {
  children: ReactNode;
  index?: string;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p className={cn("eyebrow flex items-center gap-3", tone === "light" ? "text-brand-teal" : "text-aqua", className)}>
      <span aria-hidden className="h-px w-8 bg-linear-to-r from-current to-transparent" />
      {index && <span className={tone === "light" ? "text-brand-slate" : "text-fog"}>{index}</span>}
      <span>{children}</span>
    </p>
  );
}

export function Section({
  id,
  tone = "white",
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
      className={cn(
        "relative py-24 md:py-32 lg:py-40",
        tone === "white" && "bg-white text-ink",
        tone === "mist" && "bg-mist text-ink",
        tone === "ink" && "on-dark bg-ink text-white",
        className,
      )}
    >
      {children}
    </section>
  );
}
