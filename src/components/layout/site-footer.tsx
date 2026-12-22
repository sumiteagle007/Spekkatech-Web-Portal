import { cacheLife } from "next/cache";
import Link from "next/link";

import { Logo } from "@/components/layout/logo";
import { industries } from "@/content/industries";
import { insights } from "@/content/insights";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

function Column({ title, href, links }: { title: string; href: string; links: { label: string; href: string }[] }) {
  return (
    <nav aria-label={title}>
      <h2 className="eyebrow text-fog">
        <Link href={href} className="transition-colors hover:text-white">
          {title}
        </Link>
      </h2>
      <ul className="mt-5 space-y-3">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-[0.9375rem] leading-snug text-white/78 transition-colors hover:text-aqua"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export async function SiteFooter() {
  const year = await getCurrentYear();
  const { email, phone, address } = site.contact;

  return (
    <footer className="on-dark relative overflow-hidden bg-ink text-white">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 left-[8%] h-80 w-[36rem] rounded-full bg-brand-teal/25 blur-[120px]" />
        <div className="absolute -right-32 bottom-0 h-72 w-[30rem] rounded-full bg-brand-blue/20 blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-aqua/50 to-transparent" />
      </div>

      <div className="container-x relative pt-20 pb-10 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <Link href="/" aria-label="Spekka Technologies, home" className="inline-block rounded-2xl">
              <Logo plate height={38} />
            </Link>
            <p className="mt-7 max-w-sm text-[0.9375rem] leading-relaxed text-fog">{site.footerIntro}</p>

            {(email || phone || address) && (
              <address className="mt-7 space-y-1.5 text-[0.9375rem] leading-relaxed text-white/80 not-italic">
                {email && (
                  <a href={`mailto:${email}`} className="block hover:text-aqua">
                    {email}
                  </a>
                )}
                {phone && (
                  <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="block hover:text-aqua">
                    {phone}
                  </a>
                )}
                {address?.map((line) => (
                  <span key={line} className="block text-fog">
                    {line}
                  </span>
                ))}
              </address>
            )}

            {site.social.length > 0 && (
              <ul className="mt-7 flex flex-wrap gap-2" aria-label="Social media">
                {site.social.map((s) => (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center rounded-full border border-white/15 px-4 text-sm text-white/80 transition-colors hover:border-aqua/60 hover:text-white"
                    >
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-4 lg:col-span-8 lg:pl-8">
            <Column
              title="Solutions"
              href="/solutions"
              links={[
                ...solutions.slice(0, 6).map((s) => ({ label: s.shortTitle, href: `/solutions/${s.slug}` })),
                { label: "All solutions", href: "/solutions" },
              ]}
            />
            <Column
              title="Products"
              href="/products"
              links={[
                ...products.map((p) => ({ label: p.name, href: `/products#${p.slug}` })),
                { label: "Products & platforms", href: "/products" },
              ]}
            />
            <Column
              title="Industries"
              href="/industries"
              links={industries.slice(0, 6).map((i) => ({ label: i.name, href: `/industries#${i.slug}` }))}
            />
            <Column
              title="Company"
              href="/about"
              links={[
                { label: "About Spekka", href: "/about" },
                { label: "Innovation & AI", href: "/innovation" },
                { label: "Insights", href: "/insights" },
                ...insights.slice(0, 1).map((i) => ({ label: "Latest perspective", href: `/insights/${i.slug}` })),
                { label: "Contact", href: "/contact" },
              ]}
            />
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-fog sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {year} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-white">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
