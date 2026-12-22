import { PageHero } from "@/components/layout/page-hero";
import { ContactSection } from "@/components/sections/contact-section";
import { RcmPreview } from "@/components/sections/rcm-preview";
import { Cta, TextLink } from "@/components/ui/cta";
import { ReviewNote, StatusTag } from "@/components/ui/status-tag";
import { platformAreas, products } from "@/content/products";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Products & Platforms",
  description:
    "Spekka Technologies products and platforms, including the RCM service application for healthcare revenue cycle teams.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <PageHero
        eyebrow="Products & Platforms"
        title="Engineering Digital Experiences That Matter."
        lede="A place for the platforms and applications Spekka Technologies builds. Only products that exist are named here."
      />
      <section className="bg-white py-16 md:py-24">
        <div className="container-x space-y-10">
          {products.map((product) => (
            <article key={product.slug} id={product.slug} className="scroll-mt-32 overflow-hidden rounded-[2rem] border border-line">
              <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-12">
                <div className="lg:col-span-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <StatusTag status={product.status} />
                    <span className="font-mono text-[0.6875rem] tracking-[0.14em] text-brand-slate uppercase">
                      {product.category}
                    </span>
                  </div>
                  <h2 className="display-3 mt-5 text-ink">{product.name}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-ink">{product.positioning}</p>
                  <p className="mt-4 text-[0.9375rem] leading-relaxed text-brand-slate">{product.description}</p>
                  <ReviewNote className="mt-5">
                    The product is listed under the name used by Spekka Technologies. Replace it if an official product
                    name is confirmed.
                  </ReviewNote>
                  <div className="mt-8">
                    <Cta href="/contact">Let&rsquo;s Talk</Cta>
                  </div>
                </div>
                <div className="on-dark rounded-[1.5rem] bg-ink p-3 sm:p-4 lg:col-span-7">
                  <RcmPreview />
                </div>
              </div>
              <div className="border-t border-line bg-mist p-6 sm:p-10">
                <h3 className="font-display text-xl font-semibold tracking-[-0.025em] text-ink">Key capabilities</h3>
                {!product.capabilitiesConfirmed && (
                  <ReviewNote className="mt-3">
                    These capability areas follow the stages of the revenue cycle and should be confirmed against the
                    current release before they are treated as a feature list.
                  </ReviewNote>
                )}
                <ul className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {product.capabilities.map((cap) => (
                    <li key={cap.title} className="rounded-2xl border border-line bg-white p-5">
                      <h4 className="font-display text-base font-semibold tracking-[-0.02em] text-ink">{cap.title}</h4>
                      <p className="mt-2 text-sm leading-relaxed text-brand-slate">{cap.text}</p>
                    </li>
                  ))}
                </ul>
                <TextLink href={`/solutions/${product.relatedSolution}`} className="mt-8">
                  Related solution
                </TextLink>
              </div>
            </article>
          ))}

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
