import type { CSSProperties, ReactNode } from "react";

import type { SolutionIcon } from "@/content/solutions";
import { cn } from "@/lib/utils";

/**
 * Custom Spekka icon set for the solution categories.
 * Drawn on a 32px grid with a 1.5px stroke. Each glyph has one accent element
 * that takes `--glyph-accent`, so the same drawing works on light and dark
 * surfaces. Every shape carries pathLength=1, which lets the `.glyph-draw`
 * class animate the icon being drawn without per-icon tuning.
 */

const accent: CSSProperties = { stroke: "var(--glyph-accent, currentColor)" };
const accentFill: CSSProperties = { fill: "var(--glyph-accent, currentColor)", stroke: "none" };
const P = { pathLength: 1 } as const;

const glyphs: Record<SolutionIcon, ReactNode> = {
  ai: (
    <>
      <path {...P} d="M7 10l9-4M7 10l9 6M7 22l9-6M7 22l9 4" opacity="0.55" />
      <path {...P} d="M16 6l9 10M16 16h9M16 26l9-10" style={accent} />
      <circle cx="7" cy="10" r="1.9" fill="currentColor" stroke="none" />
      <circle cx="7" cy="22" r="1.9" fill="currentColor" stroke="none" />
      <circle cx="16" cy="6" r="1.9" fill="currentColor" stroke="none" />
      <circle cx="16" cy="16" r="1.9" fill="currentColor" stroke="none" />
      <circle cx="16" cy="26" r="1.9" fill="currentColor" stroke="none" />
      <circle cx="25" cy="16" r="3" style={accentFill} />
    </>
  ),
  software: (
    <>
      <rect {...P} x="4.5" y="6.5" width="23" height="19" rx="3.5" />
      <path {...P} d="M4.5 11.5h23" opacity="0.55" />
      <path {...P} d="M12.5 15.5l-3 3 3 3M19.5 15.5l3 3-3 3" style={accent} />
      <path {...P} d="M17 15l-2 7" style={accent} opacity="0.6" />
    </>
  ),
  automation: (
    <>
      <path {...P} d="M25.4 13.6A9.7 9.7 0 0 0 7.6 10.9" />
      <path {...P} d="M7.2 6v5h5" />
      <path {...P} d="M6.6 18.4a9.7 9.7 0 0 0 17.8 2.7" />
      <path {...P} d="M24.8 26v-5h-5" />
      <path {...P} d="M17.3 11.2l-4.1 5.3h5.6l-4.1 5.3" style={accent} />
    </>
  ),
  transform: (
    <>
      <rect {...P} x="4.5" y="14.5" width="13" height="13" rx="2.5" opacity="0.55" />
      <circle {...P} cx="21" cy="11" r="6.5" style={accent} />
      <path {...P} d="M10 22l5-5M15 21v-4h-4" />
    </>
  ),
  cloud: (
    <>
      <path {...P} d="M10.2 19.5a5 5 0 0 1-.7-9.95 6.6 6.6 0 0 1 12.6 1.1 4.45 4.45 0 0 1 .4 8.85z" />
      <path {...P} d="M11 23v3.5M16 22.5v4.5M21 23v3.5" style={accent} />
      <path {...P} d="M8.5 28h15" opacity="0.5" />
    </>
  ),
  data: (
    <>
      <path {...P} d="M6 27v-8M12 27V15M18 27v-6M24 27V11" />
      <path {...P} d="M5 12.5l6-4 6.5 4.5 7-7.5" style={accent} />
      <circle cx="25" cy="5" r="1.9" style={accentFill} />
    </>
  ),
  people: (
    <>
      <circle {...P} cx="11" cy="10" r="3.75" />
      <path {...P} d="M4.25 25.5c0-4.1 3-6.8 6.75-6.8s6.75 2.7 6.75 6.8" />
      <rect {...P} x="20.5" y="6.5" width="7" height="7" rx="2" style={accent} />
      <rect {...P} x="20.5" y="17" width="7" height="7" rx="2" style={accent} opacity="0.6" />
    </>
  ),
  health: (
    <>
      <rect {...P} x="4.5" y="4.5" width="23" height="23" rx="6.5" />
      <path {...P} d="M4.5 17.5h5l2.2-5 3.7 9 2.6-6 1.3 2h8.2" style={accent} />
      <path {...P} d="M22 8v4M20 10h4" opacity="0.6" />
    </>
  ),
  apps: (
    <>
      <rect {...P} x="5" y="5" width="9.5" height="9.5" rx="2.6" />
      <rect {...P} x="17.5" y="5" width="9.5" height="9.5" rx="2.6" opacity="0.55" />
      <rect {...P} x="5" y="17.5" width="9.5" height="9.5" rx="2.6" opacity="0.55" />
      <path {...P} d="M22.25 18v8.5M18 22.25h8.5" style={accent} />
    </>
  ),
  compass: (
    <>
      <circle {...P} cx="16" cy="16" r="11.5" />
      <path {...P} d="M20.6 11.4l-2.7 6.5-6.5 2.7 2.7-6.5z" style={accent} />
      <path {...P} d="M16 7v1.5M16 23.5V25M7 16h1.5M23.5 16H25" opacity="0.55" />
    </>
  ),
};

export function SolutionGlyph({
  name,
  className,
  draw = false,
  strokeWidth = 1.5,
}: {
  name: SolutionIcon;
  className?: string;
  /** Animate the glyph being drawn (restarts whenever the element remounts). */
  draw?: boolean;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-8", draw && "glyph-draw", className)}
    >
      {glyphs[name]}
    </svg>
  );
}
