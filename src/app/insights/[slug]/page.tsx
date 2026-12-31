import { Suspense } from "react";
import { notFound } from "next/navigation";

import { InsightMotif } from "@/components/icons/insight-motif";
import { PageHero } from "@/components/layout/page-hero";
import { ContactSection } from "@/components/sections/contact-section";
import { TextLink } from "@/components/ui/cta";
import { getInsight, insights, readingMinutes, type InsightBlock } from "@/content/insights";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return insights.map((insight) => ({ slug: insight.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) return {};
  return pageMeta({
    title: insight.title,
    description: insight.summary,
    path: `/insights/${insight.slug}`,
    type: "article",
  });
}

function Block({ block }: { block: InsightBlock }) {
  if (block.type === "h2") return <h2>{block.text}</h2>;
  if (block.type === "ul") {
    return (
      <ul>
        {block.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p>{block.text}</p>;
}

export default function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[60svh] bg-canvas" />}>
      <InsightDetail params={params} />
    </Suspense>
  );
}

async function InsightDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const insight = getInsight(slug);
  if (!insight) notFound();

  return (
    <>
      <PageHero eyebrow={insight.topic} title={insight.title} lede={insight.summary}>
        <p className="mt-6 type-label tabular-nums text-fg-secondary">{readingMinutes(insight)} min read</p>
      </PageHero>
      <article className="py-16 md:py-20">
        <div className="container-x grid gap-6 lg:grid-cols-12">
          <div className="glass-1 overflow-hidden rounded-2xl lg:col-span-4 lg:self-start">
            <div className="h-48">
              <InsightMotif motif={insight.motif} />
            </div>
          </div>
          <div className="glass-1 prose-spekka rounded-2xl p-6 md:p-8 lg:col-span-8">
            {insight.body.map((block, i) => (
              <Block key={i} block={block} />
            ))}
            <div className="mt-8">
              <TextLink href="/insights">All insights</TextLink>
            </div>
          </div>
        </div>
      </article>
      <ContactSection compact />
    </>
  );
}
