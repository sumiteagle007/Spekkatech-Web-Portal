import { Reveal, SplitText } from "@/components/motion/reveal";
import { SolutionsExplorer } from "@/components/sections/solutions-explorer";
import { Cta } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { ReviewNote } from "@/components/ui/status-tag";
import { solutions } from "@/content/solutions";

export function SolutionsSection() {
  return (
    <Section id="solutions" labelledBy="solutions-heading">
      <div className="container-x">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
          <div className="lg:col-span-7">
            <Reveal y={8}>
              <Eyebrow index="01">Solutions</Eyebrow>
            </Reveal>
            <SplitText
              as="h2"
              id="solutions-heading"
              text="Technology solutions for complex organizations."
              className="display-2 mt-6"
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <p className="lede text-fg-secondary">
              From intelligent automation to the platforms that run the business, each capability is engineered around a
              real operational need.
            </p>
            <ReviewNote className="mt-4">
              Healthcare technology is a confirmed offering. Other categories are proposed and stay editable until Spekka
              Technologies confirms them.
            </ReviewNote>
          </Reveal>
        </div>

        <div className="mt-8 lg:mt-12">
          <SolutionsExplorer solutions={solutions} />
        </div>

        <Reveal className="mt-8 flex justify-start">
          <Cta href="/solutions" variant="outline">
            View all solutions
          </Cta>
        </Reveal>
      </div>
    </Section>
  );
}
