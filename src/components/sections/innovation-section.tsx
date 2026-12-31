import { Reveal, SplitText, Stagger, StaggerItem } from "@/components/motion/reveal";
import { SignalDiagram } from "@/components/sections/signal-diagram";
import { ThemeViz } from "@/components/sections/theme-viz";
import { Cta } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { innovation, themes } from "@/content/innovation";

export function DistinctionPanel() {
  const { available, concept } = innovation.distinction;
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <div className="glass-1 rounded-2xl p-6">
        <p className="flex items-center gap-2 type-label text-aqua">
          <span className="size-2 rounded-full bg-aqua" aria-hidden />
          {available.label}
        </p>
        <p className="mt-2 text-[16px] leading-6 text-fg">{available.text}</p>
      </div>
      <div className="glass-1 rounded-2xl p-6">
        <p className="flex items-center gap-2 type-label text-fg-secondary">
          <span className="size-2 rounded-full border border-fg-secondary" aria-hidden />
          {concept.label}
        </p>
        <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{concept.text}</p>
      </div>
    </div>
  );
}

export function ThemeGrid({ detailed = false }: { detailed?: boolean }) {
  return (
    <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {themes.map((theme, i) => (
        <StaggerItem as="li" key={theme.key} className="glass-1 group relative flex flex-col rounded-2xl p-6">
          <div className="flex items-center justify-between">
            <span className="type-label tabular-nums text-fg-secondary">0{i + 1}</span>
            <span className="type-label text-fg-secondary">Capability theme</span>
          </div>
          <div className="my-6 rounded-lg border border-white/8 bg-white/[0.04] px-2 py-4 transition-colors duration-[180ms] group-hover:border-aqua/30">
            <ThemeViz name={theme.key} />
          </div>
          <h3 className="type-title">{theme.title}</h3>
          <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{theme.text}</p>
          {detailed && <p className="mt-4 text-[16px] leading-6 text-fg-secondary">{theme.detail}</p>}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

export function InnovationSection() {
  return (
    <Section id="innovation" labelledBy="innovation-heading" className="overflow-hidden">
      <div className="container-x relative">
        <div className="grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
          <div className="lg:col-span-7">
            <Reveal y={8}>
              <Eyebrow>{innovation.eyebrow}</Eyebrow>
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
            <p className="lede text-fg-secondary">{innovation.lede}</p>
          </Reveal>
        </div>

        <Reveal className="mt-8 lg:mt-12">
          <SignalDiagram />
        </Reveal>

        <div className="mt-8 lg:mt-12">
          <ThemeGrid />
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-8">
            <DistinctionPanel />
          </Reveal>
          <Reveal className="lg:col-span-4 lg:justify-self-end" delay={0.1}>
            <Cta href="/innovation" variant="outline" size="lg">
              Explore Innovation &amp; AI
            </Cta>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
