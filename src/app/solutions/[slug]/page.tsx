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
    <Suspense fallback={<div className="min-h-[60svh] bg-ink" />}>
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
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <StatusTag status={solution.status} tone="dark" />
          <Cta href="/contact" variant="light" size="sm">
            Let&rsquo;s Talk
          </Cta>
        </div>
      </PageHero>

      <section className="bg-white py-16 md:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              className="mb-8 flex size-16 items-center justify-center rounded-2xl border border-line bg-mist text-ink"
              style={{ ["--glyph-accent" as string]: "#1e5eff" }}
            >
              <SolutionGlyph name={solution.icon} />
            </div>
            <p className="text-lg leading-relaxed text-ink">{solution.description}</p>
            {solution.status === "proposed" && (
              <p className="mt-6 rounded-2xl border border-line bg-mist p-5 text-sm leading-relaxed text-brand-slate">
                This category is proposed. It describes a service Spekka Technologies may offer and should be confirmed
                before it is presented as a current capability.
              </p>
            )}
          </div>
          <aside className="lg:col-span-5">
            <div className="rounded-[1.5rem] border border-line bg-mist p-6 sm:p-8">
              <h2 className="font-display text-lg font-semibold tracking-[-0.02em] text-ink">Focus areas</h2>
              <ul className="mt-4 space-y-3">
                {solution.focus.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.9375rem] text-ink">
                    <span className="mt-2 size-1.5 shrink-0 rotate-45 bg-brand-blue" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
              <h2 className="mt-8 font-display text-lg font-semibold tracking-[-0.02em] text-ink">What this is for</h2>
              <ul className="mt-4 space-y-3">
                {solution.outcomes.map((item) => (
                  <li key={item} className="text-[0.9375rem] leading-relaxed text-brand-slate">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="bg-mist py-16">
        <div className="container-x">
          <h2 className="font-display text-2xl font-semibold tracking-[-0.03em] text-ink">Other solutions</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((item) => (
              <li key={item.slug} className="rounded-[1.25rem] border border-line bg-white p-6">
                <StatusTag status={item.status} />
                <h3 className="mt-4 font-display text-lg font-semibold tracking-[-0.02em] text-ink">{item.shortTitle}</h3>
                <p className="mt-2 text-sm leading-relaxed text-brand-slate">{item.summary}</p>
                <TextLink href={`/solutions/${item.slug}`} className="mt-5">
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
