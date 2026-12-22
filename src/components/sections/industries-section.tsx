import { Reveal, SplitText } from "@/components/motion/reveal";
import { IndustriesShowcase } from "@/components/sections/industries-showcase";
import { Eyebrow, Section } from "@/components/ui/section";
import { ReviewNote } from "@/components/ui/status-tag";
import { industries } from "@/content/industries";

export function IndustriesSection() {
  return (
    <Section tone="mist" id="industries" labelledBy="industries-heading">
      <div className="container-x">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-7">
            <Reveal y={14}>
              <Eyebrow index="03">Industries</Eyebrow>
            </Reveal>
            <SplitText
              as="h2"
              id="industries-heading"
              text="Where intelligent technology meets real operations."
              className="display-2 mt-6 text-ink"
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <p className="lede text-brand-slate">
              Each industry has its own constraints. The work changes with the domain, the regulation and the people who
              depend on the system.
            </p>
            <ReviewNote className="mt-4">
              Healthcare is a confirmed focus. Other industries are proposed areas of application.
            </ReviewNote>
          </Reveal>
        </div>
        <Reveal className="mt-12 lg:mt-16">
          <IndustriesShowcase industries={industries} />
        </Reveal>
      </div>
    </Section>
  );
}
