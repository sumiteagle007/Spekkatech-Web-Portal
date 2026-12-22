import { IndustryArt } from "@/components/icons/industry-art";
import { PageHero } from "@/components/layout/page-hero";
import { ContactSection } from "@/components/sections/contact-section";
import { StatusTag } from "@/components/ui/status-tag";
import { industries } from "@/content/industries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries",
  description:
    "How Spekka Technologies applies technology across healthcare and other industries, with healthcare confirmed as a current focus.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Technology shaped by the domain it serves."
        lede="Healthcare is a confirmed focus, including automation and revenue cycle management. Other industries are proposed areas of application."
      />
      <section className="bg-white py-16 md:py-24">
        <div className="container-x grid gap-6">
          {industries.map((industry, i) => (
            <article
              key={industry.slug}
              id={industry.slug}
              className="scroll-mt-32 grid overflow-hidden rounded-[1.75rem] border border-line lg:grid-cols-12"
            >
              <div
                className="relative min-h-56 lg:col-span-5"
                style={{ background: `linear-gradient(160deg, ${industry.tone.from}, ${industry.tone.to})` }}
              >
                <IndustryArt name={industry.art} color={industry.tone.accent} className="absolute inset-0" />
              </div>
              <div className="p-6 sm:p-8 lg:col-span-7 lg:p-10">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.14em] text-brand-slate">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <StatusTag status={industry.status} />
                </div>
                <h2 className="display-3 mt-4 text-ink">{industry.name}</h2>
                <p className="mt-3 text-lg text-ink">{industry.headline}</p>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-slate">{industry.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {industry.focus.map((item) => (
                    <li key={item} className="rounded-full bg-mist px-3 py-1 text-sm text-ink">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
      <ContactSection compact />
    </>
  );
}
