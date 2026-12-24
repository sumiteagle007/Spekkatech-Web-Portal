import { Reveal, SplitText } from "@/components/motion/reveal";
import { RcmPreview } from "@/components/sections/rcm-preview";
import { Cta, TextLink } from "@/components/ui/cta";
import { Eyebrow, Section } from "@/components/ui/section";
import { ReviewNote, StatusTag } from "@/components/ui/status-tag";
import { platformAreas, products } from "@/content/products";

export function ProductsSection() {
  const rcm = products.find((product) => product.slug === "rcm-service-application") ?? products[0];
  const hrProducts = products.filter((product) => product.slug === "karyahr" || product.slug === "absquarehr");

  return (
    <Section id="products" labelledBy="products-heading">
      <div className="container-x">
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-7">
            <Reveal y={14}>
              <Eyebrow index="02">Products &amp; Platforms</Eyebrow>
            </Reveal>
            <SplitText
              as="h2"
              id="products-heading"
              text="Engineering Digital Experiences That Matter."
              className="display-2 mt-6 text-ink"
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <p className="lede text-brand-slate">
              KaryaHR, ABsquareHR, and the RCM service application sit alongside the solutions we engineer.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:mt-20 lg:grid-cols-2">
          {hrProducts.map((product) => (
            <Reveal key={product.slug} className="rounded-[1.5rem] border border-line bg-mist p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <StatusTag status={product.status} />
                <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-brand-slate uppercase">
                  {product.category}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold tracking-[-0.025em] text-ink">{product.name}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-slate">{product.positioning}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Cta href={`/products#${product.slug}`} variant="ink" size="sm">
                  Explore Product
                </Cta>
                {product.demoHref && (
                  <Cta href={product.demoHref} variant="outline" size="sm">
                    Request Demo
                  </Cta>
                )}
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6">
          <article
            id={rcm.slug}
            className="on-dark relative overflow-hidden rounded-[2rem] bg-ink text-white"
          >
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 right-0 h-72 w-[28rem] rounded-full bg-brand-blue/25 blur-[110px]" />
              <div className="absolute bottom-0 left-0 h-64 w-[24rem] rounded-full bg-brand-teal/25 blur-[100px]" />
              <div className="grid-lines absolute inset-0 opacity-70" />
            </div>

            <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12 lg:p-12">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag status={rcm.status} tone="dark" />
                  <span className="font-mono text-[0.6875rem] tracking-[0.16em] text-fog uppercase">{rcm.category}</span>
                </div>
                <h3 className="display-3 mt-6">{rcm.name}</h3>
                <p className="mt-4 text-lg leading-relaxed text-white/90">{rcm.positioning}</p>
                <p className="mt-4 text-[0.9375rem] leading-relaxed text-fog">{rcm.description}</p>
                <ul className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                  {rcm.capabilities.slice(0, 4).map((cap) => (
                    <li key={cap.title} className="flex gap-3 text-sm text-white/85">
                      <span className="mt-1.5 size-1.5 shrink-0 rotate-45 bg-aqua" aria-hidden />
                      <span>
                        <span className="font-medium text-white">{cap.title}.</span> {cap.text}
                      </span>
                    </li>
                  ))}
                </ul>
                {!rcm.capabilitiesConfirmed && (
                  <ReviewNote tone="dark" className="mt-5">
                    Capability areas describe the revenue cycle stages this application addresses and should be confirmed
                    against the current release.
                  </ReviewNote>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <Cta href={`/products#${rcm.slug}`} variant="light">
                    Explore Product
                  </Cta>
                  <Cta href="/contact" variant="ghost-dark">
                    Let&rsquo;s Talk
                  </Cta>
                </div>
              </div>
              <div className="lg:col-span-7 lg:pt-4">
                <RcmPreview />
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {platformAreas.map((area) => (
            <Reveal key={area.title} className="rounded-[1.5rem] border border-line bg-mist p-7 sm:p-8">
              <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-ink">{area.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-slate">{area.text}</p>
              <TextLink href={area.href} className="mt-6">
                {area.cta}
              </TextLink>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
