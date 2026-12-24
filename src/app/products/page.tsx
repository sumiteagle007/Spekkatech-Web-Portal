import { PageHero } from "@/components/layout/page-hero";
import { ContactSection } from "@/components/sections/contact-section";
import { ProductVideo } from "@/components/sections/product-video";
import { RcmPreview } from "@/components/sections/rcm-preview";
import { Cta, TextLink } from "@/components/ui/cta";
import { ReviewNote, StatusTag } from "@/components/ui/status-tag";
import { comparisonCallout, platformAreas, products } from "@/content/products";
import { productsJsonLd } from "@/lib/product-jsonld";
import { pageMeta, serializeJsonLd } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products & Platforms",
  description:
    "Spekka Technologies products, including KaryaHR, ABsquareHR, and the RCM service application for healthcare revenue cycle teams.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(productsJsonLd()) }} />
      <PageHero
        eyebrow="Products & Platforms"
        title="Engineering Digital Experiences That Matter."
        lede="Platforms Spekka Technologies builds, including KaryaHR, ABsquareHR, and the RCM service application."
      />
      <section className="bg-white py-16 md:py-24">
        <div className="container-x space-y-10">
          {products.map((product) => (
            <article key={product.slug} id={product.slug} className="scroll-mt-32 overflow-hidden rounded-[2rem] border border-line">
              <div className="p-6 sm:p-10 lg:p-12">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusTag status={product.status} />
                  <span className="rounded-full border border-line bg-mist px-3 py-1 font-mono text-[0.6875rem] tracking-[0.14em] text-brand-slate uppercase">
                    {product.badge}
                  </span>
                </div>
                <h2 className="display-3 mt-5 text-ink">{product.headline}</h2>
                <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink">{product.positioning}</p>
                <p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-brand-slate">{product.description}</p>
                {product.reviewNote && <ReviewNote className="mt-5">{product.reviewNote}</ReviewNote>}

                <h3 className="mt-10 font-display text-xl font-semibold tracking-[-0.025em] text-ink">Feature highlights</h3>
                {!product.capabilitiesConfirmed && (
                  <ReviewNote className="mt-3">
                    These capability areas follow the stages of the revenue cycle and should be confirmed against the
                    current release before they are treated as a feature list.
                  </ReviewNote>
                )}
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {product.highlights.map((item) => (
                    <li key={item.title} className="rounded-2xl border border-line bg-mist p-5">
                      <h4 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">{item.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-brand-slate">{item.text}</p>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-10 font-display text-xl font-semibold tracking-[-0.025em] text-ink">How it fits the work</h3>
                <ul className="mt-6 grid gap-4 md:grid-cols-3">
                  {product.pillars.map((pillar) => (
                    <li key={pillar.title} className="rounded-2xl border border-line p-5">
                      <h4 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">{pillar.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-brand-slate">{pillar.text}</p>
                    </li>
                  ))}
                </ul>

                {product.video ? (
                  <div className="mt-10">
                    <ProductVideo
                      src={product.video.src}
                      poster={product.video.poster}
                      captions={product.video.captions}
                      title={product.video.title}
                      caption={product.video.caption}
                    />
                  </div>
                ) : (
                  <div className="on-dark mt-10 rounded-[1.5rem] bg-ink p-3 sm:p-4">
                    <RcmPreview />
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Cta href={product.demoHref ?? "/contact"}>{product.demoLabel ?? "Let’s Talk"}</Cta>
                  <TextLink href={`/solutions/${product.relatedSolution}`}>Related solution</TextLink>
                </div>
              </div>
            </article>
          ))}

          <aside className="rounded-[1.5rem] border border-line bg-mist p-7 sm:p-8">
            <p className="text-lg leading-relaxed text-ink">{comparisonCallout.text}</p>
            <div className="mt-6">
              <Cta href={comparisonCallout.href}>{comparisonCallout.cta}</Cta>
            </div>
          </aside>

          <div className="grid gap-4 md:grid-cols-2">
            {platformAreas.map((area) => (
              <div key={area.title} className="rounded-[1.5rem] border border-line p-7">
                <h2 className="font-display text-xl font-semibold tracking-[-0.025em] text-ink">{area.title}</h2>
                <p className="mt-3 text-[0.9375rem] leading-relaxed text-brand-slate">{area.text}</p>
                <TextLink href={area.href} className="mt-6">
                  {area.cta}
                </TextLink>
              </div>
            ))}
          </div>
        </div>
      </section>
      <ContactSection compact />
    </>
  );
}
