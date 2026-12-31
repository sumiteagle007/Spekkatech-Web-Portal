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
        <div className="grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-6">
          <div className="lg:col-span-7">
            <Reveal y={8}>
              <Eyebrow index="02">Products &amp; Platforms</Eyebrow>
            </Reveal>
            <SplitText
              as="h2"
              id="products-heading"
              text="Engineering Digital Experiences That Matter."
              className="display-2 mt-6"
            />
          </div>
          <Reveal className="lg:col-span-5" delay={0.12}>
            <p className="lede text-fg-secondary">
              KaryaHR, ABsquareHR, and the RCM service application sit alongside the solutions we engineer.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 grid gap-4 lg:mt-12 lg:grid-cols-2">
          {hrProducts.map((product) => (
            <Reveal key={product.slug} className="glass-1 rounded-2xl p-6">
              <div className="flex flex-wrap items-center gap-2">
                <StatusTag status={product.status} />
                <span className="type-label text-fg-secondary">{product.category}</span>
              </div>
              <h3 className="type-title mt-4">{product.name}</h3>
              <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{product.positioning}</p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Cta href={`/products#${product.slug}`} size="sm">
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

        <Reveal className="mt-4">
          <article id={rcm.slug} className="glass-2 relative overflow-hidden rounded-2xl text-fg">
            <div className="relative grid gap-8 p-6 lg:grid-cols-12 lg:gap-6 lg:p-8">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusTag status={rcm.status} />
                  <span className="type-label text-fg-secondary">{rcm.category}</span>
                </div>
                <h3 className="type-title mt-4">{rcm.name}</h3>
                <p className="mt-4 text-[16px] leading-6 text-fg">{rcm.positioning}</p>
                <p className="mt-4 text-[16px] leading-6 text-fg-secondary">{rcm.description}</p>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-1">
                  {rcm.highlights.slice(0, 4).map((cap) => (
                    <li key={cap.title} className="flex gap-2 text-[16px] leading-6 text-fg-secondary">
                      <span className="mt-2 size-1 shrink-0 rotate-45 bg-aqua" aria-hidden />
                      <span>
                        <span className="font-medium text-fg">{cap.title}.</span> {cap.text}
                      </span>
                    </li>
                  ))}
                </ul>
                {!rcm.capabilitiesConfirmed && (
                  <ReviewNote className="mt-4">
                    Capability areas describe the revenue cycle stages this application addresses and should be confirmed
                    against the current release.
                  </ReviewNote>
                )}
                <div className="mt-6 flex flex-wrap gap-2">
                  <Cta href={`/products#${rcm.slug}`}>Explore Product</Cta>
                  <Cta href="/contact" variant="ghost-dark">
                    Let&rsquo;s Talk
                  </Cta>
                </div>
              </div>
              <div className="lg:col-span-7">
                <RcmPreview />
              </div>
            </div>
          </article>
        </Reveal>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {platformAreas.map((area) => (
            <Reveal key={area.title} className="glass-1 rounded-2xl p-6">
              <h3 className="type-title">{area.title}</h3>
              <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{area.text}</p>
              <TextLink href={area.href} className="mt-4">
                {area.cta}
              </TextLink>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
