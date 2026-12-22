import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SignalDiagram } from "@/components/sections/signal-diagram";
import { ThemeViz } from "@/components/sections/theme-viz";
import { Cta } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { innovation, themes } from "@/content/innovation";

export function DistinctionPanel() {
  const { available, concept } = innovation.distinction;
  return (
    <div className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2">
      <div className="bg-ink-800 p-6 sm:p-7">
        <p className="flex items-center gap-2.5 font-mono text-[0.6875rem] tracking-[0.18em] text-aqua uppercase">
          <span className="size-1.5 rounded-full bg-aqua" aria-hidden />
          {available.label}
        </p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/85">{available.text}</p>
      </div>
      <div className="bg-ink-800 p-6 sm:p-7">
        <p className="flex items-center gap-2.5 font-mono text-[0.6875rem] tracking-[0.18em] text-fog uppercase">
          <span className="size-1.5 rounded-full border border-fog" aria-hidden />
          {concept.label}
        </p>
        <p className="mt-3 text-[0.9375rem] leading-relaxed text-fog">{concept.text}</p>
      </div>
    </div>
  );
}

export function ThemeGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <Stagger
      as="ul"
      className="grid gap-px overflow-hidden rounded-[2rem] bg-white/10 sm:grid-cols-2 lg:grid-cols-3"
    >
      {themes.map((theme, i) => (
        <StaggerItem
          as="li"
          key={theme.key}
          className="group relative flex flex-col bg-ink-800 p-7 transition-colors duration-500 hover:bg-ink-700 sm:p-8"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-[0.6875rem] tracking-[0.18em] text-fog">0{i + 1}</span>
            <span className="font-mono text-[0.625rem] tracking-[0.16em] text-fog/80 uppercase">Capability theme</span>
          </div>
          <div className="my-6 rounded-2xl border border-white/8 bg-ink/60 px-3 py-4 transition-colors duration-500 group-hover:border-aqua/30">
            <ThemeViz name={theme.key} />
          </div>
          <h3 className="font-display text-xl leading-snug font-semibold tracking-[-0.025em] text-white">{theme.title}</h3>
          <p className="mt-2.5 text-[0.9375rem] leading-relaxed text-fog">{theme.text}</p>
          {detailed && <p className="mt-4 border-t border-white/10 pt-4 text-sm leading-relaxed text-fog/90">{theme.detail}</p>}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function InnovationSection() {
  return (
    <Section tone="ink" id="innovation" labelledBy="innovation-heading" className="overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute top-[18%] left-1/2 h-[34rem] w-[60rem] -translate-x-1/2 rounded-full bg-brand-blue/14 blur-[140px]" />
        <div className="absolute top-0 left-[-10%] h-96 w-[34rem] rounded-full bg-brand-teal/18 blur-[130px]" />
        <div className="grid-lines absolute inset-0 [mask-image:linear-gradient(to_bottom,transparent,#000_20%,#000_60%,transparent)]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="container-x relative">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-7">
            <Reveal y={14}>
              <Eyebrow tone="dark">{innovation.eyebrow}</Eyebrow>
            </Reveal>
            <SplitText
              as="h2"
              id="innovation-heading"
              text={innovation.headline}
              highlight={["intelligence"]}
              className="display-2 mt-6"
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.15}>
            <p className="lede text-fog">{innovation.lede}</p>
          </Reveal>
        </div>

        <Reveal className="mt-16 lg:mt-24">
          <SignalDiagram />
        </Reveal>

        <div className="mt-16 lg:mt-24">
          <ThemeGrid />
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-8">
            <DistinctionPanel />
          </Reveal>
          <Reveal className="lg:col-span-4 lg:justify-self-end" delay={0.1}>
            <Cta href="/innovation" variant="ghost-dark" size="lg">
              Explore Innovation &amp; AI
            </Cta>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
