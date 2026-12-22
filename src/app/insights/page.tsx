import { PageHero } from "@/components/layout/page-hero";
import { InsightsSection } from "@/components/sections/insights-section";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Insights",
  description:
    "Perspectives from Spekka Technologies on healthcare automation, applied AI, modernization and architecture.",
  path: "/insights",
});

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Ideas that hold up in delivery."
        lede="Short perspectives on the engineering decisions behind intelligent systems. No client stories, and no figures we cannot stand behind."
      />
      <InsightsSection showAllLink={false} />
    </>
  );
}
