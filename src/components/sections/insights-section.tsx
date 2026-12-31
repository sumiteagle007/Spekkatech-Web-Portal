import Link from "next/link";

import { InsightMotif } from "@/components/icons/insight-motif";
import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/reveal";
import { Cta } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { insights, readingMinutes } from "@/content/insights";

export function InsightsSection({ limit, showAllLink = true }: { limit?: number; showAllLink?: boolean }) {
  const items = limit ? insights.slice(0, limit) : insights;

  return (
    <Section id="insights" labelledBy="insights-heading">
      <div className="container-x">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Reveal y={8}>
              <Eyebrow index="06">Insights</Eyebrow>
            </Reveal>
            <SplitText as="h2" id="insights-heading" text="Perspectives from the work of engineering." className="display-2 mt-6" />
          </div>
          {showAllLink && (
            <Reveal>
              <Cta href="/insights" variant="outline">
                All insights
              </Cta>
            </Reveal>
          )}
        </div>

        <Stagger as="ul" className="mt-8 grid gap-4 md:grid-cols-2">
          {items.map((insight) => (
            <StaggerItem as="li" key={insight.slug}>
              <Link
                href={`/insights/${insight.slug}`}
                className="glass-1 group flex h-full flex-col overflow-hidden rounded-2xl"
              >
                <div className="on-dark relative h-40 overflow-hidden">
                  <InsightMotif motif={insight.motif} className="absolute inset-0 transition-transform duration-[180ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:scale-105" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <p className="type-label text-sky">
                    {insight.topic} · <span className="tabular-nums">{readingMinutes(insight)}</span> min read
                  </p>
                  <h3 className="type-title mt-2">{insight.title}</h3>
                  <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{insight.summary}</p>
                  <span className="mt-6 text-[16px] leading-6 font-medium text-sky">Read perspective</span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </Section>
  );
}
