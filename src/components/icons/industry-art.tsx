import type { ReactNode } from "react";

import type { IndustryArt as Art } from "@/content/industries";
import { cn } from "@/lib/utils";

/**
 * Generative line art that gives each industry its own visual identity.
 * Every pattern is drawn on a 400×520 canvas and scaled with `slice`, so it
 * fills both the narrow collapsed panels and the wide expanded ones.
 */

const W = 400;
const H = 520;

function range(n: number) {
  return Array.from({ length: n }, (_, i) => i);
}

function hexPath(cx: number, cy: number, r: number) {
  return (
    range(6)
      .map((i) => {
        const a = (Math.PI / 3) * i + Math.PI / 6;
        return `${i ? "L" : "M"}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy + r * Math.sin(a)).toFixed(1)}`;
      })
      .join("") + "Z"
  );
}

const art: Record<Art, ReactNode> = {
  // Healthcare: vital-sign traces over a field of small crosses.
  pulse: (
    <>
      {range(6).flatMap((r) =>
        range(5).map((c) => (
          <path
            key={`${r}-${c}`}
            d={`M${40 + c * 80} ${50 + r * 84}v12M${34 + c * 80} ${56 + r * 84}h12`}
            opacity="0.22"
          />
        )),
      )}
      {[150, 270, 390].map((y, i) => (
        <path
          key={y}
          d={`M-10 ${y}H${90 + i * 30}l14 -34 22 78 20 -104 18 82 12 -22H420`}
          strokeWidth={i === 1 ? 2.4 : 1.4}
          opacity={i === 1 ? 0.95 : 0.4}
          strokeDasharray={i === 1 ? "18 46" : undefined}
          className={i === 1 ? "animate-dash-slow motion-static" : undefined}
        />
      ))}
      <path d="M-10 270H120l14 -34 22 78 20 -104 18 82 12 -22H420" opacity="0.3" />
    </>
  ),
  // Information technology: a grid of cells with an active diagonal.
  matrix: (
    <>
      {range(10).flatMap((r) =>
        range(8).map((c) => {
          const on = (r + c * 3) % 7 === 0 || (r * 2 + c) % 11 === 0;
          return (
            <rect
              key={`${r}-${c}`}
              x={22 + c * 46}
              y={24 + r * 48}
              width="30"
              height="30"
              rx="7"
              fill={on ? "currentColor" : "none"}
              fillOpacity={on ? 0.55 : 0}
              opacity={on ? 1 : 0.28}
              className={on ? "animate-pulse-soft motion-static" : undefined}
              style={on ? { animationDelay: `${((r + c) % 5) * 0.55}s` } : undefined}
            />
          );
        }),
      )}
    </>
  ),
  // Financial services: candles and a steady rising line.
  ledger: (
    <>
      {range(6).map((i) => (
        <path key={i} d={`M0 ${80 + i * 80}H400`} opacity="0.14" />
      ))}
      {range(11).map((i) => {
        const x = 24 + i * 35;
        const base = 400 - i * 24 + (i % 3) * 22;
        const h = 44 + ((i * 7) % 4) * 16;
        return (
          <g key={i} opacity={0.35 + (i / 11) * 0.5}>
            <path d={`M${x} ${base - h - 18}V${base + 18}`} />
            <rect x={x - 7} y={base - h} width="14" height={h} rx="3" fill="currentColor" fillOpacity={i % 2 ? 0.5 : 0.12} />
          </g>
        );
      })}
      <path d="M10 430C90 400 130 340 200 300S310 200 392 110" strokeWidth="2.2" />
      <circle cx="392" cy="110" r="5" fill="currentColor" stroke="none" />
    </>
  ),
  // Manufacturing: a honeycomb of precise cells.
  hex: (
    <>
      {range(8).flatMap((r) =>
        range(6).map((c) => {
          const cx = 20 + c * 76 + (r % 2 ? 38 : 0);
          const cy = 30 + r * 66;
          const on = (r * 5 + c * 2) % 9 === 0;
          return (
            <path
              key={`${r}-${c}`}
              d={hexPath(cx, cy, 36)}
              fill={on ? "currentColor" : "none"}
              fillOpacity={on ? 0.35 : 0}
              opacity={on ? 0.95 : 0.3}
            />
          );
        }),
      )}
    </>
  ),
  // Retail: rows of varied tags, like stocked shelves.
  shelves: (
    <>
      {range(9).map((r) => {
        let x = 16 + ((r * 13) % 24);
        const y = 30 + r * 54;
        const items: ReactNode[] = [];
        let i = 0;
        while (x < 380) {
          const w = 26 + ((r * 7 + i * 11) % 5) * 14;
          const on = (r + i * 2) % 6 === 0;
          items.push(
            <rect
              key={i}
              x={x}
              y={y}
              width={w}
              height="30"
              rx="15"
              fill={on ? "currentColor" : "none"}
              fillOpacity={on ? 0.5 : 0}
              opacity={on ? 1 : 0.32}
            />,
          );
          x += w + 10;
          i++;
        }
        return <g key={r}>{items}</g>;
      })}
      {range(9).map((r) => (
        <path key={r} d={`M0 ${68 + r * 54}H400`} opacity="0.12" />
      ))}
    </>
  ),
  // Education: knowledge radiating outward.
  rings: (
    <>
      {range(9).map((i) => (
        <circle
          key={i}
          cx="60"
          cy="470"
          r={60 + i * 52}
          opacity={0.75 - i * 0.07}
          strokeWidth={i === 3 ? 2.2 : 1.2}
          strokeDasharray={i === 3 ? "4 14" : undefined}
        />
      ))}
      {[
        [162, 352],
        [254, 244],
        [340, 118],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="6" fill="currentColor" stroke="none" />
      ))}
      <path d="M60 470L162 352 254 244 340 118" opacity="0.5" />
    </>
  ),
  // Professional services: overlapping circles of expertise.
  orbit: (
    <>
      <circle cx="150" cy="220" r="120" opacity="0.6" />
      <circle cx="250" cy="220" r="120" opacity="0.6" />
      <circle cx="200" cy="306" r="120" opacity="0.6" />
      <path d="M200 116a120 120 0 0 1 0 208 120 120 0 0 1 0-208z" fill="currentColor" fillOpacity="0.16" stroke="none" />
      <circle cx="200" cy="250" r="8" fill="currentColor" stroke="none" />
      <circle cx="200" cy="250" r="190" opacity="0.2" strokeDasharray="2 12" />
      {[
        [62, 138],
        [338, 138],
        [200, 470],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M200 250L${x} ${y}`} opacity="0.28" />
          <circle cx={x} cy={y} r="5" fill="currentColor" stroke="none" opacity="0.8" />
        </g>
      ))}
    </>
  ),
  // Enterprise: a skyline of structured blocks.
  blocks: (
    <>
      {range(9).map((i) => {
        const x = 14 + i * 43;
        const h = 120 + ((i * 53) % 7) * 44;
        const on = i % 4 === 1;
        return (
          <g key={i}>
            <rect
              x={x}
              y={H - 40 - h}
              width="34"
              height={h}
              rx="6"
              fill="currentColor"
              fillOpacity={on ? 0.34 : 0.06}
              opacity={on ? 1 : 0.5}
            />
            {range(Math.floor(h / 26)).map((j) => (
              <path key={j} d={`M${x + 8} ${H - 58 - j * 26}h18`} opacity="0.35" />
            ))}
          </g>
        );
      })}
      <path d={`M0 ${H - 40}H400`} opacity="0.5" />
    </>
  ),
};

export function IndustryArt({ name, color, className }: { name: Art; color: string; className?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={cn("size-full", className)}
      style={{ color }}
    >
      {art[name]}
    </svg>
  );
}
