import { Hero } from "@/components/hero/hero";
import { ApproachSection } from "@/components/sections/approach-section";
import { ContactSection } from "@/components/sections/contact-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { InnovationSection } from "@/components/sections/innovation-section";
import { InsightsSection } from "@/components/sections/insights-section";
import { Intro } from "@/components/sections/intro";
import { ProductsSection } from "@/components/sections/products-section";
import { SolutionsSection } from "@/components/sections/solutions-section";
import { WhySection } from "@/components/sections/why-section";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: `${site.name} | ${site.tagline.replace(/\.$/, "")}`,
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <SolutionsSection />
      <InnovationSection />
      <ProductsSection />
      <IndustriesSection />
      <WhySection />
      <ApproachSection />
      <InsightsSection limit={4} />
      <ContactSection />
    </>
  );
}
