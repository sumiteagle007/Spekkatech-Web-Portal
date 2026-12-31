import { PageHero } from "@/components/layout/page-hero";
import { ContactSection } from "@/components/sections/contact-section";
import { DistinctionPanel, ThemeGrid } from "@/components/sections/innovation-section";
import { SignalDiagram } from "@/components/sections/signal-diagram";
import { innovation } from "@/content/innovation";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Innovation & AI",
  description: innovation.lede,
  path: "/innovation",
});

export default function InnovationPage() {
  return (
    <>
      <PageHero eyebrow={innovation.eyebrow} title={innovation.headline} lede={innovation.lede} />
      <section className="on-dark py-16 text-fg md:py-20">
        <div className="container-x">
          <SignalDiagram />
          <div className="mt-12">
            <ThemeGrid detailed />
          </div>
          <div className="mt-8">
            <DistinctionPanel />
          </div>
        </div>
      </section>
      <ContactSection compact />
    </>
  );
}
