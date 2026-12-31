import { Suspense } from "react";
import { notFound } from "next/navigation";

import { SolutionGlyph } from "@/components/icons/solution-glyph";
import { PageHero } from "@/components/layout/page-hero";
import { ContactSection } from "@/components/sections/contact-section";
import { Cta, TextLink } from "@/components/ui/cta";
import { StatusTag } from "@/components/ui/status-tag";
import { getSolution, solutions } from "@/content/solutions";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) return {};
  return pageMeta({
    title: solution.title,
    description: solution.summary,
    path: `/solutions/${solution.slug}`,
  });
}

export default function SolutionDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-[60svh] bg-canvas" />}>
      <SolutionDetail params={params} />
    </Suspense>
  );
}

async function SolutionDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const solution = getSolution(slug);
  if (!solution) notFound();

  const related = solutions.filter((item) => item.slug !== solution.slug).slice(0, 3);

  return (
    <>
      <PageHero eyebrow="Solution" title={solution.title} lede={solution.summary}>
        <div className="mt-6 flex flex-wrap items-center gap-2">
          <StatusTag status={solution.status} />
          <Cta href="/contact" size="sm">
            Let&rsquo;s Talk
          </Cta>
        </div>
      </PageHero>

      <section className="py-16 md:py-20">
        <div className="container-x grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              className="glass-1 mb-6 flex size-16 items-center justify-center rounded-2xl text-fg"
              style={{ ["--glyph-accent" as string]: "#82a8ff" }}
            >
              <SolutionGlyph name={solution.icon} />
            </div>
            <p className="text-[16px] leading-6 text-fg">{solution.description}</p>
            {solution.status === "proposed" && (
              <p className="glass-1 mt-6 rounded-2xl p-4 text-[16px] leading-6 text-fg-secondary">
                This category is proposed. It describes a service Spekka Technologies may offer.
              </p>
            )}
          </div>
          <aside className="lg:col-span-5">
            <div className="glass-1 rounded-2xl p-6">
              <h2 className="type-title">Focus areas</h2>
              <ul className="mt-4 space-y-2">
                {solution.focus.map((item) => (
                  <li key={item} className="flex gap-2 text-[16px] leading-6 text-fg">
                    <span className="mt-2 size-2 shrink-0 rotate-45 bg-brand-blue" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <h2 className="type-title mt-6">What this is for</h2>
              <ul className="mt-4 space-y-2">
                {solution.outcomes.map((item) => (
                  <li key={item} className="text-[16px] leading-6 text-fg-secondary">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-16">
        <div className="container-x">
          <h2 className="type-title">Other solutions</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="glass-1 rounded-2xl p-6">
                <StatusTag status={item.status} />
                <h3 className="type-title mt-4">{item.shortTitle}</h3>
                <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{item.summary}</p>
                <TextLink href={`/solutions/${item.slug}`} className="mt-4">
                  Learn more
                </TextLink>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <ContactSection compact />
    </>
  );
}
