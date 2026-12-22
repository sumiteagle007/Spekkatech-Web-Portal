import { cn } from "@/lib/utils";

const stages = [
  { label: "Patient access", state: "done" },
  { label: "Coding", state: "done" },
  { label: "Claims", state: "active" },
  { label: "Denials", state: "next" },
  { label: "Payments", state: "next" },
] as const;

const rows = [
  { id: "CLM-1842", stage: "Claim prepared", status: "Ready" },
  { id: "CLM-1841", stage: "Awaiting payer", status: "In review" },
  { id: "CLM-1836", stage: "Denial routed", status: "Action" },
  { id: "CLM-1829", stage: "Payment posted", status: "Closed" },
];

/**
 * Illustrative interface preview for the RCM service application.
 * It shows the shape of a revenue-cycle workspace, not a screenshot of a
 * specific release, and is labeled as such wherever it appears.
 */
export function RcmPreview({ className }: { className?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-[#0d1526] shadow-[0_40px_80px_-36px_rgb(0_0_0/0.7)]">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
            <span className="size-2.5 rounded-full bg-white/20" />
          </div>
          <p className="font-mono text-[0.625rem] tracking-[0.16em] text-fog uppercase">Revenue cycle workspace</p>
          <span className="rounded-full border border-aqua/30 bg-aqua/10 px-2 py-0.5 font-mono text-[0.5625rem] tracking-[0.12em] text-aqua uppercase">
            Preview
          </span>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[9.5rem_1fr] sm:p-5">
          <ol className="hidden flex-col gap-2 sm:flex">
            {stages.map((stage, i) => (
              <li
                key={stage.label}
                className={cn(
                  "rounded-xl border px-3 py-2.5 text-xs",
                  stage.state === "active"
                    ? "border-aqua/40 bg-aqua/10 text-white"
                    : "border-white/8 bg-white/[0.03] text-fog",
                )}
              >
                <span className="font-mono text-[0.625rem] tracking-[0.14em] text-fog">0{i + 1}</span>
                <span className="mt-1 block font-medium text-white/90">{stage.label}</span>
              </li>
            ))}
          </ol>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="font-display text-lg font-semibold tracking-[-0.03em] text-white">Work queue</p>
                <p className="mt-1 text-xs text-fog">Illustrative sample, not live operational data</p>
              </div>
              <span className="rounded-full bg-brand-blue px-3 py-1 text-xs font-medium text-white">Open claims</span>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-white/10">
              <div className="grid grid-cols-[1fr_auto] gap-3 border-b border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[0.625rem] tracking-[0.12em] text-fog uppercase sm:grid-cols-[6.5rem_1fr_auto]">
                <span>Claim</span>
                <span className="hidden sm:block">Stage</span>
                <span>Status</span>
              </div>
              {rows.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-[1fr_auto] items-center gap-3 border-b border-white/8 px-3 py-2.5 text-sm last:border-0 sm:grid-cols-[6.5rem_1fr_auto]"
                >
                  <span className="font-mono text-xs text-white/90">{row.id}</span>
                  <span className="hidden text-fog sm:block">{row.stage}</span>
                  <span
                    className={cn(
                      "rounded-full px-2 py-0.5 text-[0.6875rem]",
                      row.status === "Action" ? "bg-aqua/15 text-aqua" : "bg-white/8 text-white/75",
                    )}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/8">
              <div className="h-full w-[62%] rounded-full bg-linear-to-r from-brand-teal to-brand-blue" />
            </div>
            <p className="mt-2 text-[0.6875rem] text-fog">Cycle progress shown for illustration</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-3 text-xs leading-relaxed text-brand-slate">
        Interface preview. The layout illustrates the revenue cycle stages the application addresses.
      </figcaption>
    </figure>
  );
}
