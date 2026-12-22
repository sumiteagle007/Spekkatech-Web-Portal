import { PageHero } from "@/components/layout/page-hero";
import { ApproachSection } from "@/components/sections/approach-section";
import { ContactSection } from "@/components/sections/contact-section";
import { Intro } from "@/components/sections/intro";
import { WhySection } from "@/components/sections/why-section";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Spekka",
  description:
    "Spekka Technologies is an innovation-driven technology company focused on engineering intelligent, scalable and business-oriented solutions.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Spekka"
        title="Building the Technology Behind Tomorrow."
        lede="An innovation-driven technology company. We engineer intelligent, scalable solutions shaped around how a business works, and where it wants to go next."
      />
      <Intro showLink={false} />
      <WhySection />
      <ApproachSection />
      <ContactSection compact />
    </>
  );
}
