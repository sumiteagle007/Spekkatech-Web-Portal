import { Architecture } from "@/components/hero/architecture";
import { LightField } from "@/components/hero/light-field";
import { Reveal, SplitText } from "@/components/motion/reveal";
import { Cta } from "@/components/ui/cta";
import { capabilityStrip } from "@/content/company";
import { site } from "@/content/site";

function CapabilityStrip() {
  const items = [...capabilityStrip, ...capabilityStrip];
  return (
    <div className="relative border-t border-white/10 bg-ink/40 backdrop-blur-sm">
      <div className="mask-fade-x overflow-hidden">
        <ul
          aria-label="Areas of expertise"
          className="animate-marquee motion-static flex w-max items-center gap-10 py-5 pr-10 hover:pause"
        >
          {items.map((item, i) => (
            <li
              key={`${item}-${i}`}
              aria-hidden={i >= capabilityStrip.length}
              className="flex items-center gap-10 font-mono text-[0.6875rem] tracking-[0.2em] whitespace-nowrap text-fog uppercase"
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
    <section className="on-dark relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-white">
      {/* Atmosphere: CSS fallback first, WebGL light field fades in over it. */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(60%_55%_at_78%_62%,rgb(14_116_144/0.42),transparent_70%),radial-gradient(45%_45%_at_88%_18%,rgb(30_94_255/0.34),transparent_70%)]" />
        <LightField />
        <div className="grid-lines absolute inset-0 [mask-image:radial-gradient(80%_70%_at_70%_40%,#000_10%,transparent_75%)]" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-ink/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-linear-to-t from-ink to-transparent" />
      </div>

      <div className="container-x relative grid flex-1 items-center gap-y-6 pt-32 pb-14 sm:pt-36 lg:grid-cols-12 lg:gap-x-8 lg:pt-32 lg:pb-16">
        <div className="relative z-10 lg:col-span-7 xl:col-span-6">
          <Reveal y={14} delay={0.05}>
            <p className="eyebrow flex items-start gap-3 text-aqua">
              <span aria-hidden className="mt-[0.55em] h-px w-8 shrink-0 bg-linear-to-r from-aqua to-transparent" />
              <span className="max-w-[26rem] leading-relaxed lg:max-w-none">{site.subTagline}</span>
            </p>
          </Reveal>

          <SplitText
            as="h1"
            immediate
            delay={0.15}
            text={site.tagline}
            highlight={["forward"]}
            className="mt-7 font-display text-[clamp(2.7rem,5.4vw+0.9rem,5.9rem)] leading-[0.98] font-semibold tracking-[-0.045em]"
          />

          <Reveal delay={0.55} y={18}>
            <p className="lede mt-8 max-w-[34rem] text-fog">{site.description}</p>
          </Reveal>

          <Reveal delay={0.7} y={18}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Cta href="/solutions" size="lg">
                Explore Our Solutions
              </Cta>
              <Cta href="/contact" size="lg" variant="ghost-dark">
                Let&rsquo;s Talk
              </Cta>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5 xl:col-span-6">
          <div className="mx-auto w-[128%] max-w-[760px] -translate-x-[9%] sm:w-full sm:translate-x-0 lg:-mr-[14%] lg:w-[128%] lg:max-w-none xl:-mr-[6%] xl:w-[112%]">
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
