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
      <h2 className="type-label text-fg-secondary">
        <Link href={href} className="transition-colors duration-[180ms] hover:text-fg">
          {title}
        </Link>
      </h2>
      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.href + link.label}>
            <Link
              href={link.href}
              className="text-[16px] leading-6 text-fg-secondary transition-colors duration-[180ms] hover:text-fg"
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
    <footer className="on-dark relative overflow-hidden text-fg">
      <div className="container-x relative pt-16 pb-8 md:pt-20">
        <div className="glass-1 rounded-2xl p-6 md:p-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-6">
            <div className="lg:col-span-4">
              <Link href="/" aria-label="Spekka Technologies, home" className="inline-block rounded-lg">
                <Logo plate height={32} />
              </Link>
              <p className="mt-6 max-w-sm text-[16px] leading-6 text-fg-secondary">{site.footerIntro}</p>

              {(email || phone || address) && (
                <address className="mt-6 space-y-2 text-[16px] leading-6 text-fg not-italic">
                  {email && (
                    <a href={`mailto:${email}`} className="block hover:text-sky">
                      {email}
                    </a>
                  )}
                  {phone && (
                    <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="block hover:text-sky">
                      {phone}
                    </a>
                  )}
                  {address?.map((line) => (
                    <span key={line} className="block text-fg-secondary">
                      {line}
                    </span>
                  ))}
                </address>
              )}

              {site.social.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-2" aria-label="Social media">
                  {site.social.map((s) => (
                    <li key={s.href}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-12 items-center rounded-lg border border-white/15 px-4 text-[16px] leading-6 text-fg-secondary transition-colors duration-[180ms] hover:border-white/25 hover:text-fg md:h-10"
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 lg:col-span-8">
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

          <div className="mt-8 flex flex-col gap-4 pt-6 text-[16px] leading-6 text-fg-secondary md:flex-row md:items-center md:justify-between">
            <p className="tabular-nums">
              &copy; {year} {site.name}. All rights reserved.
            </p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              <li>
                <Link href="/privacy" className="transition-colors duration-[180ms] hover:text-fg">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="transition-colors duration-[180ms] hover:text-fg">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
