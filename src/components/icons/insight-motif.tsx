import type { Insight } from "@/content/insights";
import { cn } from "@/lib/utils";

export function InsightMotif({ motif, className }: { motif: Insight["motif"]; className?: string }) {
  return (
    <svg viewBox="0 0 320 180" className={cn("h-full w-full", className)} aria-hidden fill="none">
      {motif === "flow" && (
        <>
          <path d="M24 120C80 120 90 50 150 50h146" stroke="#5ccbe0" strokeWidth="1.6" />
          <path d="M24 50C80 50 90 130 150 130h146" stroke="#82a8ff" strokeWidth="1.6" />
          <circle cx="24" cy="120" r="5" fill="#5ccbe0" />
          <circle cx="296" cy="50" r="5" fill="#82a8ff" />
        </>
      )}
      {motif === "branch" && (
        <>
          <path d="M40 90h80M120 90c40 0 40-40 80-40h80M120 90c40 0 40 40 80 40h80" stroke="#5ccbe0" strokeWidth="1.6" />
          <circle cx="40" cy="90" r="6" fill="#ffffff" />
          <circle cx="280" cy="50" r="6" fill="#5ccbe0" />
          <circle cx="280" cy="130" r="5" stroke="#82a8ff" strokeWidth="1.5" />
        </>
      )}
      {motif === "layers" && (
        <>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={48 + i * 16} y={36 + i * 28} width="180" height="36" rx="10" stroke={i === 2 ? "#5ccbe0" : "#82a8ff"} strokeOpacity={0.4 + i * 0.25} strokeWidth="1.5" />
          ))}
        </>
      )}
      {motif === "scale" && (
        <>
          <path d="M40 140V40M40 140h240" stroke="rgb(255 255 255 / 0.25)" />
          <path d="M56 120l48-28 40 12 52-48 64-20" stroke="#5ccbe0" strokeWidth="1.8" />
          <circle cx="260" cy="36" r="5" fill="#82a8ff" />
        </>
      )}
    </svg>
  );
}
