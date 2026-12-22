import { PageHero } from "@/components/layout/page-hero";
import { ContactSection } from "@/components/sections/contact-section";
import { SolutionsExplorer } from "@/components/sections/solutions-explorer";
import { ReviewNote } from "@/components/ui/status-tag";
import { solutions } from "@/content/solutions";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Solutions",
  description:
    "Explore Spekka Technologies solutions across healthcare technology, artificial intelligence, enterprise software, automation, cloud, data and consulting.",
  path: "/solutions",
});

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Solutions"
        title="Technology solutions for complex organizations."
        lede="Each capability is presented with a clear explanation of the work it covers. Confirmed offerings and proposed categories are labeled separately."
      />
      <section className="bg-mist py-16 md:py-24">
        <div className="container-x">
          <ReviewNote className="mb-8">
            Healthcare technology and automation is a confirmed offering. Other categories are proposed until Spekka
            Technologies confirms them.
          </ReviewNote>
          <SolutionsExplorer solutions={solutions} />
        </div>
      </section>
      <ContactSection compact />
    </>
  );
}
