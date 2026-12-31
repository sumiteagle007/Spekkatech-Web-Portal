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
      <section className="py-16 md:py-20">
        <div className="container-x space-y-8">
          {products.map((product) => (
            <article key={product.slug} id={product.slug} className="glass-1 scroll-mt-32 overflow-hidden rounded-2xl">
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-center gap-2">
                  <StatusTag status={product.status} />
                  <span className="rounded-lg border border-white/8 bg-white/[0.04] px-2 py-1 type-label text-fg-secondary">
                    {product.badge}
                  </span>
                </div>
                <h2 className="display-3 mt-4">{product.headline}</h2>
                <p className="mt-4 max-w-3xl text-[16px] leading-6 text-fg">{product.positioning}</p>
                <p className="mt-4 max-w-3xl text-[16px] leading-6 text-fg-secondary">{product.description}</p>
                {product.reviewNote && <ReviewNote className="mt-4">{product.reviewNote}</ReviewNote>}

                <h3 className="type-title mt-8">Feature highlights</h3>
                {!product.capabilitiesConfirmed && (
                  <ReviewNote className="mt-2">
                    These capability areas follow the stages of the revenue cycle and should be confirmed against the
                    current release before they are treated as a feature list.
                  </ReviewNote>
                )}
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {product.highlights.map((item) => (
                    <li key={item.title} className="rounded-2xl border border-white/8 bg-white/[0.04] p-4">
                      <h4 className="type-title">{item.title}</h4>
                      <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{item.text}</p>
                    </li>
                  ))}
                </ul>

                <h3 className="type-title mt-8">How it fits the work</h3>
                <ul className="mt-6 grid gap-4 md:grid-cols-3">
                  {product.pillars.map((pillar) => (
                    <li key={pillar.title} className="rounded-2xl border border-white/8 p-4">
                      <h4 className="type-title">{pillar.title}</h4>
                      <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{pillar.text}</p>
                    </li>
                  ))}
                </ul>

                {product.video ? (
                  <div className="mt-8">
                    <ProductVideo
                      src={product.video.src}
                      poster={product.video.poster}
                      captions={product.video.captions}
                      title={product.video.title}
                      caption={product.video.caption}
                    />
                  </div>
                ) : (
                  <div className="mt-8">
                    <RcmPreview />
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Cta href={product.demoHref ?? "/contact"}>{product.demoLabel ?? "Let’s Talk"}</Cta>
                  <TextLink href={`/solutions/${product.relatedSolution}`}>Related solution</TextLink>
                </div>
              </div>
            </article>
          ))}

          <aside className="glass-1 rounded-2xl p-6 md:p-8">
            <p className="text-[16px] leading-6 text-fg">{comparisonCallout.text}</p>
            <div className="mt-6">
              <Cta href={comparisonCallout.href}>{comparisonCallout.cta}</Cta>
            </div>
          </aside>

          <div className="grid gap-4 md:grid-cols-2">
            {platformAreas.map((area) => (
              <div key={area.title} className="glass-1 rounded-2xl p-6">
                <h2 className="type-title">{area.title}</h2>
                <p className="mt-2 text-[16px] leading-6 text-fg-secondary">{area.text}</p>
                <TextLink href={area.href} className="mt-4">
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
