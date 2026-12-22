import Link from "next/link";

import { InsightMotif } from "@/components/icons/insight-motif";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Cta } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { insights, readingMinutes } from "@/content/insights";

export function InsightsSection({ limit, showAllLink = true }: { limit?: number; showAllLink?: boolean }) {
  const items = limit ? insights.slice(0, limit) : insights;

  return (
    <Section tone="mist" id="insights" labelledBy="insights-heading">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal y={14}>
              <Eyebrow index="06">Insights</Eyebrow>
            </Reveal>
            <SplitText as="h2" id="insights-heading" text="Perspectives from the work of engineering." className="display-2 mt-6 text-ink" />
          </div>
          {showAllLink && (
            <Reveal>
              <Cta href="/insights" variant="outline">
                All insights
              </Cta>
            </Reveal>
          )}
        </div>

        <Stagger as="ul" className="mt-12 grid gap-4 md:grid-cols-2">
          {items.map((insight) => (
            <StaggerItem as="li" key={insight.slug}>
              <Link
                href={`/insights/${insight.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-white transition-shadow duration-500 hover:shadow-[0_24px_50px_-32px_rgb(11_18_32/0.45)]"
              >
                <div className="on-dark relative h-40 overflow-hidden bg-ink">
                  <InsightMotif motif={insight.motif} className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <p className="font-mono text-[0.6875rem] tracking-[0.16em] text-brand-teal uppercase">
                    {insight.topic} · {readingMinutes(insight)} min read
                  </p>
                  <h3 className="mt-3 font-display text-xl leading-snug font-semibold tracking-[-0.025em] text-ink">
                    {insight.title}
                  </h3>
                  <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-slate">{insight.summary}</p>
                  <span className="mt-6 text-sm font-medium text-brand-blue">Read perspective</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
