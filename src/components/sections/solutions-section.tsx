import { Reveal, SplitText } from "@/components/motion/reveal";
import { SolutionsExplorer } from "@/components/sections/solutions-explorer";
import { Cta } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { ReviewNote } from "@/components/ui/status-tag";
import { solutions } from "@/content/solutions";

export function SolutionsSection() {
  return (
    <Section tone="mist" id="solutions" labelledBy="solutions-heading">
      <div className="container-x">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-7">
            <Reveal y={14}>
              <Eyebrow index="01">Solutions</Eyebrow>
            </Reveal>
            <SplitText
              as="h2"
              id="solutions-heading"
              text="Technology solutions for complex organizations."
              className="display-2 mt-6 text-ink"
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <p className="lede text-brand-slate">
              From intelligent automation to the platforms that run the business, each capability is engineered around a
              real operational need.
            </p>
            <ReviewNote className="mt-4">
              Healthcare technology is a confirmed offering. Other categories are proposed and stay editable until Spekka
              Technologies confirms them.
            </ReviewNote>
          </Reveal>
        </div>

        <div className="mt-14 lg:mt-20">
          <SolutionsExplorer solutions={solutions} />
        </div>

        <Reveal className="mt-12 flex justify-start lg:mt-16">
          <Cta href="/solutions" variant="outline">
            View all solutions
          </Cta>
        </Reveal>
      </div>
    </Section>
  );
}
