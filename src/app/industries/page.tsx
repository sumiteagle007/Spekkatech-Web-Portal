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
      <section className="py-16 md:py-20">
        <div className="container-x grid gap-4">
          {industries.map((industry, i) => (
            <article
              key={industry.slug}
              id={industry.slug}
              className="glass-1 scroll-mt-32 grid overflow-hidden rounded-2xl lg:grid-cols-12"
            >
              <div
                className="relative min-h-56 lg:col-span-5"
                style={{ background: `linear-gradient(160deg, ${industry.tone.from}, ${industry.tone.to})` }}
              >
                <IndustryArt name={industry.art} color={industry.tone.accent} className="absolute inset-0" />
              </div>
              <div className="p-6 lg:col-span-7 lg:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="type-label tabular-nums text-fg-secondary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <StatusTag status={industry.status} />
                </div>
                <h2 className="display-3 mt-4">{industry.name}</h2>
                <p className="mt-2 text-[16px] leading-6 text-fg">{industry.headline}</p>
                <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{industry.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {industry.focus.map((item) => (
                    <li key={item} className="rounded-lg bg-white/[0.04] px-2 py-2 text-[16px] leading-6 text-fg">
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
