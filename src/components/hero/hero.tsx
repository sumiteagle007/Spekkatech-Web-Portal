import { Architecture } from "@/components/hero/architecture";
import { LightField } from "@/components/hero/light-field";
import { Reveal, SplitText } from "@/components/motion/reveal";
import { Cta } from "@/components/ui/cta";
import { capabilityStrip } from "@/content/company";
import { site } from "@/content/site";

function CapabilityStrip() {
  const items = [...capabilityStrip, ...capabilityStrip];
  return (
    <div className="glass-1 relative">
      <div className="mask-fade-x overflow-hidden">
        <ul
          aria-label="Areas of expertise"
          className="animate-marquee motion-static flex w-max items-center gap-8 py-4 pr-8 hover:pause"
        >
          {items.map((item, i) => (
            <li
              key={`${item}-${i}`}
              aria-hidden={i >= capabilityStrip.length}
              className="flex items-center gap-8 type-label whitespace-nowrap text-fg-secondary"
            >
              <span>{item}</span>
              <span aria-hidden className="size-1 rotate-45 bg-aqua/70" />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden text-fg">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-canvas" />
        <LightField className="opacity-[0.16]" />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(80%_70%_at_70%_40%,#000_10%,transparent_75%)]" />
      </div>

      <div className="container-x relative grid flex-1 items-center gap-y-8 pt-32 pb-16 lg:grid-cols-12 lg:gap-x-6 lg:pt-32">
        <div className="relative z-10 lg:col-span-7">
          <Reveal y={8} delay={0.05}>
            <p className="eyebrow flex items-start gap-2 text-sky">
              <span aria-hidden className="mt-2 h-px w-8 shrink-0 bg-linear-to-r from-sky to-transparent" />
              <span className="max-w-[26rem] lg:max-w-none">{site.subTagline}</span>
            </p>
          </Reveal>

          <SplitText
            as="h1"
            immediate
            delay={0.15}
            text={site.tagline}
            highlight={["forward"]}
            className="display-1 mt-6"
          />

          <Reveal delay={0.55} y={8}>
            <p className="lede mt-6 max-w-[34rem] text-fg-secondary">{site.description}</p>
          </Reveal>

          <Reveal delay={0.7} y={8}>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Cta href="/solutions" size="lg">
                Explore Our Solutions
              </Cta>
              <Cta href="/contact" size="lg" variant="ghost-dark">
                Let&rsquo;s Talk
              </Cta>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5">
          <div className="mx-auto w-full max-w-[760px]">
            <div className="animate-float motion-static">
              <Architecture />
            </div>
          </div>
        </div>
      </div>

      <CapabilityStrip />
    </section>
  );
}
