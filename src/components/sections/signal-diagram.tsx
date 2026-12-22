import { signalDiagram } from "@/content/innovation";

/**
 * Animated "signals to action" diagram.
 *
 * Signals enter on one side, pass through an intelligence layer and leave as
 * outcomes. Two drawings share the same idea: a horizontal composition for
 * wide screens and a vertical one for phones, so labels stay legible.
 * Motion is CSS-only (stroke-dash offsets), so it costs no JavaScript.
 */

const { inputs, outputs, core } = signalDiagram;

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-in`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#5ccbe0" stopOpacity="0.1" />
        <stop offset="1" stopColor="#5ccbe0" stopOpacity="0.55" />
      </linearGradient>
      <linearGradient id={`${id}-out`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#82a8ff" stopOpacity="0.55" />
        <stop offset="1" stopColor="#82a8ff" stopOpacity="0.1" />
      </linearGradient>
      <linearGradient id={`${id}-core`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#19a5c6" />
        <stop offset="1" stopColor="#1e5eff" />
      </linearGradient>
      <radialGradient id={`${id}-halo`} cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#1e5eff" stopOpacity="0.55" />
        <stop offset="0.6" stopColor="#0e7490" stopOpacity="0.16" />
        <stop offset="1" stopColor="#0e7490" stopOpacity="0" />
      </radialGradient>
    </defs>
  );
}

function Core({ id, cx, cy, scale = 1 }: { id: string; cx: number; cy: number; scale?: number }) {
  return (
    <g transform={`translate(${cx} ${cy}) scale(${scale})`}>
      <circle r="150" fill={`url(#${id}-halo)`} />
      <circle r="104" fill="none" stroke="#ffffff" strokeOpacity="0.08" />
      <circle
        r="86"
        fill="none"
        stroke="#5ccbe0"
        strokeOpacity="0.5"
        strokeDasharray="3 13"
        strokeLinecap="round"
        strokeWidth="1.6"
        className="animate-spin-slow motion-static"
      />
      <circle
        r="68"
        fill="none"
        stroke="#82a8ff"
        strokeOpacity="0.55"
        strokeDasharray="70 36 18 36"
        strokeWidth="1.4"
        className="animate-spin-slow motion-static"
        style={{ animationDirection: "reverse", animationDuration: "24s" }}
      />
      <rect x="-44" y="-44" width="88" height="88" rx="26" fill={`url(#${id}-core)`} />
      <rect x="-44" y="-44" width="88" height="88" rx="26" fill="none" stroke="#ffffff" strokeOpacity="0.45" />
      <rect x="-15" y="-15" width="30" height="30" rx="9" fill="#ffffff" className="animate-pulse-soft motion-static" />
    </g>
  );
}

function Pill({ x, y, w, label, align }: { x: number; y: number; w: number; label: string; align: "in" | "out" }) {
  return (
    <g>
      <rect x={x} y={y - 23} width={w} height="46" rx="23" fill="#0f182a" stroke="#ffffff" strokeOpacity="0.14" />
      <circle cx={align === "in" ? x + w - 20 : x + 20} cy={y} r="3.5" fill={align === "in" ? "#5ccbe0" : "#82a8ff"} />
      <text
        x={align === "in" ? x + 22 : x + 38}
        y={y + 4.5}
        fill="#ffffff"
        fillOpacity="0.88"
        fontSize="14"
        className="font-sans"
        letterSpacing="-0.1"
      >
        {label}
      </text>
    </g>
  );
}

function Flow({ d, color, gradient, delay, reverse }: { d: string; color: string; gradient: string; delay: number; reverse?: boolean }) {
  return (
    <g fill="none">
      <path d={d} stroke={gradient} strokeWidth="1.3" />
      <path
        d={d}
        stroke={color}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="4 60"
        className="animate-dash motion-static"
        style={{ animationDelay: `${-delay}s`, animationDuration: "2.6s", animationDirection: reverse ? "reverse" : "normal" }}
      />
    </g>
  );
}

export function SignalDiagram() {
  const ys = [70, 170, 270, 370];
  const mobileXs = [92, 268];

  return (
    <figure className="relative">
      <figcaption className="sr-only">
        Diagram: {inputs.join(", ")} flow into an intelligence layer, which produces {outputs.join(", ").toLowerCase()}.
      </figcaption>

      {/* Wide screens */}
      <svg viewBox="0 0 1120 440" className="hidden h-auto w-full md:block" aria-hidden>
        <Defs id="sd" />
        {ys.map((y, i) => (
          <Flow
            key={`in-${y}`}
            d={`M206 ${y}C340 ${y} 360 220 472 220`}
            color="#5ccbe0"
            gradient="url(#sd-in)"
            delay={i * 0.6}
          />
        ))}
        {ys.map((y, i) => (
          <Flow
            key={`out-${y}`}
            d={`M648 220C760 220 780 ${y} 914 ${y}`}
            color="#82a8ff"
            gradient="url(#sd-out)"
            delay={i * 0.6 + 0.3}
          />
        ))}
        <Core id="sd" cx={560} cy={220} />
        {inputs.map((label, i) => (
          <Pill key={label} x={26} y={ys[i]} w={180} label={label} align="in" />
        ))}
        {outputs.map((label, i) => (
          <Pill key={label} x={914} y={ys[i]} w={180} label={label} align="out" />
        ))}
        <text x="560" y="400" textAnchor="middle" fill="#a3b0c4" fontSize="11" letterSpacing="2.4" className="font-mono uppercase">
          {core}
        </text>
        <text x="116" y="18" textAnchor="middle" fill="#5ccbe0" fontSize="11" letterSpacing="2.4" className="font-mono uppercase">
          Signals
        </text>
        <text x="1004" y="18" textAnchor="middle" fill="#82a8ff" fontSize="11" letterSpacing="2.4" className="font-mono uppercase">
          Outcomes
        </text>
      </svg>

      {/* Phones */}
      <svg viewBox="0 0 360 640" className="mx-auto h-auto w-full max-w-sm md:hidden" aria-hidden>
        <Defs id="sdm" />
        {[0, 1, 2, 3].map((i) => {
          const x = mobileXs[i % 2];
          const y = i < 2 ? 56 : 114;
          return (
            <Flow
              key={`min-${i}`}
              d={`M${x} ${y + 23}C${x} ${200} 180 190 180 262`}
              color="#5ccbe0"
              gradient="#5ccbe055"
              delay={i * 0.6}
            />
          );
        })}
        {[0, 1, 2, 3].map((i) => {
          const x = mobileXs[i % 2];
          const y = i < 2 ? 526 : 584;
          return (
            <Flow
              key={`mout-${i}`}
              d={`M180 378C180 450 ${x} 440 ${x} ${y - 23}`}
              color="#82a8ff"
              gradient="#82a8ff55"
              delay={i * 0.6 + 0.3}
            />
          );
        })}
        <Core id="sdm" cx={180} cy={320} scale={0.8} />
        {inputs.map((label, i) => (
          <Pill key={label} x={mobileXs[i % 2] - 80} y={i < 2 ? 56 : 114} w={160} label={label} align="in" />
        ))}
        {outputs.map((label, i) => (
          <Pill key={label} x={mobileXs[i % 2] - 80} y={i < 2 ? 526 : 584} w={160} label={label} align="out" />
        ))}
        <text x="180" y="14" textAnchor="middle" fill="#5ccbe0" fontSize="10.5" letterSpacing="2.2" className="font-mono uppercase">
          Signals
        </text>
        <text x="180" y="632" textAnchor="middle" fill="#82a8ff" fontSize="10.5" letterSpacing="2.2" className="font-mono uppercase">
          Outcomes
        </text>
      </svg>
    </figure>
  );
}
