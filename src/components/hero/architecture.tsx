"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from "motion/react";
import { useEffect, type CSSProperties, type ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Isometric "architecture" composition for the hero.
 *
 * Four floating planes describe how Spekka thinks about a technology estate:
 * infrastructure at the base, then data, automation and intelligence. The
 * drawing is pure SVG (crisp at any size, no 3D runtime) projected with an
 * isometric matrix; depth comes from per-layer pointer parallax.
 */

const CX = 240;
const SIDE = 230;
const GAP = 114;
const TOP = 28;
const ISO = "matrix(0.866 0.5 -0.866 0.5 0 0)";

const layerY = (k: number) => TOP + (3 - k) * GAP;
const project = (u: number, v: number, k: number) => ({
  x: CX + (u - v) * 0.866,
  y: layerY(k) + (u + v) * 0.5,
});

const LABELS = ["Infrastructure", "Data", "Automation", "Intelligence"];

/** Points near the two front edges, so the columns between layers stay visible. */
const COLUMNS: [number, number][] = [
  [206, 58],
  [206, 138],
  [198, 198],
  [138, 206],
  [58, 206],
];

function useParallax(x: MotionValue<number>, y: MotionValue<number>, depth: number) {
  const tx = useTransform(x, (v) => v * depth);
  const ty = useTransform(y, (v) => v * depth * 0.6);
  return { x: tx, y: ty };
}

function Layer({
  k,
  px,
  py,
  children,
  top = false,
}: {
  k: number;
  px: MotionValue<number>;
  py: MotionValue<number>;
  children: ReactNode;
  top?: boolean;
}) {
  const reduce = useReducedMotion();
  const parallax = useParallax(px, py, 6 + k * 7);
  const y = layerY(k);

  return (
    <motion.g style={parallax}>
      <motion.g
        initial={reduce ? false : { opacity: 0, y: -46 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1], delay: 0.35 + k * 0.14 }}
      >
        {/* Plate thickness */}
        <g transform={`translate(${CX} ${y + 11})`}>
          <g transform={ISO}>
            <rect width={SIDE} height={SIDE} rx="30" fill={top ? "#0a2f6e" : "#070c16"} opacity={top ? 0.9 : 0.85} />
          </g>
        </g>
        <g transform={`translate(${CX} ${y})`}>
          <g transform={ISO}>
            <rect
              width={SIDE}
              height={SIDE}
              rx="30"
              fill={top ? "url(#plate-top)" : "url(#plate)"}
              stroke={top ? "url(#plate-top-stroke)" : "url(#plate-stroke)"}
              strokeWidth="1.2"
            />
            {children}
          </g>
        </g>
      </motion.g>
    </motion.g>
  );
}

function Columns({ k, px, py }: { k: number; px: MotionValue<number>; py: MotionValue<number> }) {
  const parallax = useParallax(px, py, 6 + k * 7 + 3.5);
  return (
    <motion.g style={parallax}>
      {COLUMNS.map(([u, v], i) => {
        const { x, y } = project(u, v, k);
        return (
          <g key={`${k}-${i}`}>
            <line x1={x} y1={y} x2={x} y2={y - GAP} stroke="url(#column)" strokeWidth="1" />
            <circle cx={x} cy={y} r="2" fill="#5ccbe0" opacity="0.7" />
            <g
              className="animate-rise motion-static"
              style={
                {
                  "--rise": `${-(GAP - 14)}px`,
                  animationDelay: `${(i * 0.55 + k * 0.9) % 2.8}s`,
                  animationDuration: `${2.6 + ((i + k) % 3) * 0.5}s`,
                } as CSSProperties
              }
            >
              <circle cx={x} cy={y} r="5" fill="#5ccbe0" opacity="0.18" />
              <circle cx={x} cy={y} r="2.1" fill="#d7f6fb" />
            </g>
          </g>
        );
      })}
    </motion.g>
  );
}

export function Architecture({ className }: { className?: string }) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const px = useSpring(mx, { stiffness: 50, damping: 18, mass: 0.8 });
  const py = useSpring(my, { stiffness: 50, damping: 18, mass: 0.8 });

  useEffect(() => {
    if (reduce) return;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx.set((e.clientX / window.innerWidth) * 2 - 1);
      my.set((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [mx, my, reduce]);

  const dots: [number, number][] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) dots.push([40 + c * 30, 40 + r * 30]);
  const lit = new Set([2, 9, 13, 20, 22, 27, 31]);

  return (
    <svg
      viewBox="0 0 660 680"
      className={cn("h-auto w-full overflow-visible", className)}
      role="img"
      aria-label="Abstract layered technology architecture: infrastructure, data, automation and intelligence."
    >
      <defs>
        <linearGradient id="plate" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22335a" stopOpacity="0.92" />
          <stop offset="1" stopColor="#0d1526" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="plate-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.42" />
          <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.1" />
          <stop offset="1" stopColor="#5ccbe0" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="plate-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#19a5c6" stopOpacity="0.92" />
          <stop offset="0.55" stopColor="#1e5eff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#123bb0" stopOpacity="0.92" />
        </linearGradient>
        <linearGradient id="plate-top-stroke" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#8fe3f2" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="column" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#5ccbe0" stopOpacity="0.7" />
          <stop offset="1" stopColor="#82a8ff" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id="floor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#1e9ec0" stopOpacity="0.55" />
          <stop offset="0.55" stopColor="#1e5eff" stopOpacity="0.16" />
          <stop offset="1" stopColor="#1e5eff" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Floor glow and orbit lines */}
      <ellipse cx={CX} cy="598" rx="300" ry="78" fill="url(#floor)" />
      <g transform={`translate(${CX} 520)`}>
        <g transform="scale(1 0.5)">
          <circle
            r="285"
            fill="none"
            stroke="#ffffff"
            strokeOpacity="0.1"
            strokeDasharray="2 10"
            className="animate-spin-slow motion-static"
            style={{ transformOrigin: "0 0" }}
          />
          <circle r="238" fill="none" stroke="#5ccbe0" strokeOpacity="0.16" />
        </g>
      </g>

      {/* 01 Infrastructure */}
      <Layer k={0} px={px} py={py}>
        {dots.map(([u, v], i) => (
          <circle
            key={i}
            cx={u}
            cy={v}
            r={lit.has(i) ? 3.2 : 2.2}
            fill={lit.has(i) ? "#5ccbe0" : "#ffffff"}
            opacity={lit.has(i) ? 1 : 0.22}
            className={lit.has(i) ? "animate-pulse-soft motion-static" : undefined}
            style={lit.has(i) ? { animationDelay: `${(i % 5) * 0.6}s` } : undefined}
          />
        ))}
      </Layer>
      <Columns k={0} px={px} py={py} />

      {/* 02 Data */}
      <Layer k={1} px={px} py={py}>
        {[50, 82, 114, 146, 178].map((v, i) => (
          <g key={v}>
            <line x1="30" y1={v} x2="200" y2={v} stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1.2" />
            <line
              x1="30"
              y1={v}
              x2="200"
              y2={v}
              stroke={i % 2 ? "#82a8ff" : "#5ccbe0"}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeDasharray="16 48"
              className="animate-dash motion-static"
              style={{ animationDuration: `${2.6 + i * 0.7}s`, animationDirection: i % 2 ? "reverse" : "normal" }}
            />
          </g>
        ))}
      </Layer>
      <Columns k={1} px={px} py={py} />

      {/* 03 Automation */}
      <Layer k={2} px={px} py={py}>
        <path d="M52 60H130V128H190" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.4" />
        <path d="M130 128V178H64" fill="none" stroke="#ffffff" strokeOpacity="0.2" strokeWidth="1.4" />
        <path
          d="M52 60H130V128H190"
          fill="none"
          stroke="#5ccbe0"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="10 54"
          className="animate-dash motion-static"
        />
        <path
          d="M130 128V178H64"
          fill="none"
          stroke="#82a8ff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="10 54"
          className="animate-dash-slow motion-static"
        />
        {[
          [38, 46, false],
          [116, 46, false],
          [116, 114, true],
          [176, 114, false],
          [50, 164, false],
        ].map(([u, v, hot], i) => (
          <rect
            key={i}
            x={u as number}
            y={v as number}
            width="28"
            height="28"
            rx="8"
            fill={hot ? "#1e5eff" : "#101a2e"}
            stroke={hot ? "#bcd0ff" : "#5ccbe0"}
            strokeOpacity={hot ? 1 : 0.7}
            strokeWidth="1.3"
          />
        ))}
      </Layer>
      <Columns k={2} px={px} py={py} />

      {/* 04 Intelligence */}
      <Layer k={3} px={px} py={py} top>
        <rect x="34" y="34" width="162" height="162" rx="24" fill="none" stroke="#ffffff" strokeOpacity="0.32" strokeWidth="1.2" />
        <rect x="64" y="64" width="102" height="102" rx="18" fill="#ffffff" fillOpacity="0.12" stroke="#ffffff" strokeOpacity="0.6" strokeWidth="1.2" />
        <circle cx="115" cy="115" r="58" fill="url(#core)" opacity="0.55" className="animate-pulse-soft motion-static" />
        <rect x="93" y="93" width="44" height="44" rx="12" fill="#ffffff" />
        {[
          [115, 34, 115, 64],
          [115, 166, 115, 196],
          [34, 115, 64, 115],
          [166, 115, 196, 115],
        ].map(([x1, y1, x2, y2], i) => (
          <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#ffffff" strokeOpacity="0.55" strokeWidth="1.2" />
        ))}
      </Layer>

      {/* Layer index */}
      <g className="hidden font-mono sm:block" fontSize="10.5" letterSpacing="2.1">
        {LABELS.map((label, k) => {
          const y = layerY(k) + SIDE / 2;
          return (
            <motion.g
              key={label}
              initial={reduce ? false : { opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 1.1 + k * 0.12 }}
            >
              <circle cx={CX + 207} cy={y} r="2.5" fill="#5ccbe0" />
              <line x1={CX + 213} y1={y} x2={CX + 246} y2={y} stroke="#ffffff" strokeOpacity="0.28" />
              <text x={CX + 256} y={y + 3.5} fill="#5ccbe0">
                {`0${k + 1}`}
              </text>
              <text x={CX + 284} y={y + 3.5} fill="#ffffff" fillOpacity="0.82">
                {label.toUpperCase()}
              </text>
            </motion.g>
          );
        })}
      </g>
    </svg>
  );
}
