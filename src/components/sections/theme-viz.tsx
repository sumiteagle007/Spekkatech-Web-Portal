import type { ReactNode } from "react";

import type { ThemeViz as Viz } from "@/content/innovation";
import { cn } from "@/lib/utils";

/**
 * Six small abstract data visualizations, one per innovation theme.
 * All are drawn on a 240×120 canvas and animated with CSS only.
 */

const AQUA = "#5ccbe0";
const SKY = "#82a8ff";
const DIM = "rgb(255 255 255 / 0.16)";

const viz: Record<Viz, ReactNode> = {
  // A task moving through a sequence of steps.
  workflow: (
    <>
      <path d="M28 60H212" stroke={DIM} strokeWidth="1.4" />
      <path
        d="M28 60H212"
        stroke={AQUA}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="18 46"
        className="animate-dash motion-static"
        style={{ animationDirection: "reverse" }}
      />
      {[28, 89, 150, 212].map((x, i) => (
        <g key={x}>
          <rect x={x - 15} y="45" width="30" height="30" rx="9" fill="#0f182a" stroke={i === 3 ? SKY : AQUA} strokeWidth="1.4" />
          <rect
            x={x - 5}
            y="55"
            width="10"
            height="10"
            rx="3"
            fill={i === 3 ? SKY : AQUA}
            className="animate-pulse-soft motion-static"
            style={{ animationDelay: `${i * 0.7}s` }}
          />
        </g>
      ))}
    </>
  ),
  // Options narrowing to one recommended path.
  decision: (
    <>
      <path d="M30 60C80 60 90 24 150 24H206M30 60C80 60 90 96 150 96H206" fill="none" stroke={DIM} strokeWidth="1.4" />
      <path d="M30 60H206" fill="none" stroke={DIM} strokeWidth="1.4" />
      <path
        d="M30 60C80 60 90 24 150 24H206"
        fill="none"
        stroke={AQUA}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="14 50"
        className="animate-dash motion-static"
        style={{ animationDirection: "reverse" }}
      />
      <circle cx="30" cy="60" r="7" fill="#0f182a" stroke="#ffffff" strokeOpacity="0.7" strokeWidth="1.4" />
      <circle cx="210" cy="60" r="5" fill="#0f182a" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.4" />
      <circle cx="210" cy="96" r="5" fill="#0f182a" stroke="#ffffff" strokeOpacity="0.3" strokeWidth="1.4" />
      <circle cx="210" cy="24" r="11" fill={AQUA} fillOpacity="0.2" className="animate-pulse-soft motion-static" />
      <circle cx="210" cy="24" r="6" fill={AQUA} />
    </>
  ),
  // History, then a projection with a widening range.
  forecast: (
    <>
      {[30, 60, 90].map((y) => (
        <path key={y} d={`M20 ${y}H220`} stroke="rgb(255 255 255 / 0.07)" />
      ))}
      <path d="M128 66L220 18V78Z" fill={SKY} fillOpacity="0.14" />
      <path d="M20 92L44 84 66 88 90 70 110 74 128 66" fill="none" stroke="#ffffff" strokeOpacity="0.85" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path
        d="M128 66L160 54 190 50 220 40"
        fill="none"
        stroke={SKY}
        strokeWidth="2"
        strokeLinecap="round"
        strokeDasharray="6 10"
        className="animate-dash-slow motion-static"
        style={{ animationDirection: "reverse" }}
      />
      <path d="M128 14V106" stroke={AQUA} strokeOpacity="0.6" strokeDasharray="2 5" />
      <circle cx="128" cy="66" r="4.5" fill={AQUA} />
    </>
  ),
  // A loop that runs without intervention.
  automation: (
    <>
      <circle cx="120" cy="60" r="38" fill="none" stroke={DIM} strokeWidth="1.4" />
      <g className="animate-spin-slow motion-static" style={{ transformOrigin: "120px 60px", animationDuration: "9s" }}>
        <path d="M120 22a38 38 0 0 1 38 38" fill="none" stroke={AQUA} strokeWidth="3" strokeLinecap="round" />
        <circle cx="158" cy="60" r="4.5" fill={AQUA} />
      </g>
      <path d="M108 60l9 9 16-18" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      {[
        [48, 36],
        [48, 84],
        [192, 36],
        [192, 84],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 14} y={y - 5} width="28" height="10" rx="5" fill="#ffffff" fillOpacity={0.08 + (i % 2) * 0.08} />
      ))}
    </>
  ),
  // Many sources settling into one ordered structure.
  data: (
    <>
      <path d="M22 100H218" stroke={DIM} strokeWidth="1.4" />
      {[34, 52, 70, 88, 106, 124, 142, 160, 178, 196].map((x, i) => {
        const h = [28, 46, 34, 62, 50, 72, 44, 58, 80, 66][i];
        return (
          <rect
            key={x}
            x={x}
            y={100 - h}
            width="10"
            height={h}
            rx="3"
            fill={i % 3 === 2 ? AQUA : SKY}
            fillOpacity={i % 3 === 2 ? 0.95 : 0.4}
            className="animate-pulse-soft motion-static"
            style={{ animationDelay: `${i * 0.25}s`, animationDuration: "4s" }}
          />
        );
      })}
    </>
  ),
  // Independent systems held in one orbit.
  ecosystem: (
    <>
      <ellipse cx="120" cy="60" rx="92" ry="40" fill="none" stroke={DIM} strokeWidth="1.2" />
      <ellipse cx="120" cy="60" rx="56" ry="24" fill="none" stroke={DIM} strokeWidth="1.2" strokeDasharray="2 7" />
      {[
        [28, 60],
        [80, 24],
        [168, 26],
        [212, 62],
        [150, 98],
        [74, 94],
      ].map(([x, y], i) => (
        <g key={i}>
          <path d={`M120 60L${x} ${y}`} stroke={i % 2 ? SKY : AQUA} strokeOpacity="0.35" />
          <circle
            cx={x}
            cy={y}
            r="5"
            fill={i % 2 ? SKY : AQUA}
            className="animate-pulse-soft motion-static"
            style={{ animationDelay: `${i * 0.45}s` }}
          />
        </g>
      ))}
      <rect x="107" y="47" width="26" height="26" rx="8" fill="#ffffff" />
    </>
  ),
};

export function ThemeViz({ name, className }: { name: Viz; className?: string }) {
  return (
    <svg viewBox="0 0 240 120" fill="none" aria-hidden className={cn("h-auto w-full", className)}>
      {viz[name]}
    </svg>
  );
}
