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
      <div className="surface overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between px-4 py-4">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/20" />
            <span className="size-2 rounded-full bg-white/20" />
          </div>
          <p className="type-label text-fg-secondary">Revenue cycle workspace</p>
          <span className="rounded-lg border border-aqua/30 bg-aqua/10 px-2 py-1 type-label text-aqua">
            Preview
          </span>
        </div>

        <div className="grid gap-4 p-4 sm:grid-cols-[160px_1fr]">
          <ol className="hidden flex-col gap-2 sm:flex">
            {stages.map((stage, i) => (
              <li
                key={stage.label}
                className={cn(
                  "rounded-lg border px-2 py-2 text-[12px] leading-4",
                  stage.state === "active"
                    ? "border-aqua/40 bg-aqua/10 text-fg"
                    : "border-white/8 bg-white/[0.04] text-fg-secondary",
                )}
              >
                <span className="type-label tabular-nums text-fg-secondary">0{i + 1}</span>
                <span className="mt-1 block font-medium text-fg">{stage.label}</span>
              </li>
            ))}
          </ol>

          <div>
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <p className="type-title">Work queue</p>
                <p className="mt-1 text-[12px] leading-4 text-fg-secondary">Illustrative sample, not live operational data</p>
              </div>
              <span className="rounded-lg bg-brand-blue px-2 py-1 text-[12px] leading-4 font-medium text-white">Open claims</span>
            </div>

            <div className="mt-4 overflow-hidden rounded-lg border border-white/8">
              <div className="grid grid-cols-[1fr_auto] gap-2 bg-white/[0.04] px-2 py-2 type-label text-fg-secondary sm:grid-cols-[104px_1fr_auto]">
                <span>Claim</span>
                <span className="hidden sm:block">Stage</span>
                <span>Status</span>
              </div>
              {rows.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-[1fr_auto] items-center gap-2 px-2 py-2 text-[16px] leading-6 last:border-0 sm:grid-cols-[104px_1fr_auto]"
                >
                  <span className="font-mono text-[12px] leading-4 tabular-nums text-fg">{row.id}</span>
                  <span className="hidden text-fg-secondary sm:block">{row.stage}</span>
                  <span
                    className={cn(
                      "rounded-lg px-2 py-1 text-[12px] leading-4",
                      row.status === "Action" ? "bg-aqua/15 text-aqua" : "bg-white/8 text-fg-secondary",
                    )}
                  >
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/8">
              <div className="h-full w-[62%] rounded-full bg-linear-to-r from-brand-teal to-brand-blue" />
            </div>
            <p className="mt-2 text-[12px] leading-4 text-fg-secondary">Cycle progress shown for illustration</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-2 text-[12px] leading-4 text-fg-secondary">
        Interface preview. The layout illustrates the revenue cycle stages the application addresses.
      </figcaption>
    </figure>
  );
}
