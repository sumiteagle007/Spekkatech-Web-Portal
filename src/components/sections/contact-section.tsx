import { Suspense } from "react";

import { Reveal, SplitText } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Eyebrow, Section } from "@/components/ui/section";
import { site } from "@/content/site";

export function ContactSection({ compact = false, page = false }: { compact?: boolean; page?: boolean }) {
  const { email, phone, address } = site.contact;

  return (
    <Section
      tone="ink"
      id="contact"
      labelledBy="contact-heading"
      className={page ? "pt-36 pb-20 md:pt-40 md:pb-28" : compact ? "py-20 md:py-28" : undefined}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 left-[10%] h-72 w-[30rem] rounded-full bg-brand-teal/20 blur-[120px]" />
        <div className="absolute right-0 bottom-0 h-72 w-[28rem] rounded-full bg-brand-blue/20 blur-[120px]" />
      </div>
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Reveal y={14}>
            <Eyebrow tone="dark">Contact</Eyebrow>
          </Reveal>
          <SplitText as={page ? "h1" : "h2"} id="contact-heading" text="Let's Build What's Next." className="display-2 mt-6" />
          <Reveal delay={0.12}>
            <p className="lede mt-6 text-fog">
              Have a technology challenge or an ambitious idea? Let&rsquo;s explore how Spekka Technologies can help bring
              it to life.
            </p>
          </Reveal>
          {(email || phone || address) && (
            <address className="mt-8 space-y-2 text-[0.9375rem] text-white/85 not-italic">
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
        </div>
        <Reveal className="rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-5 sm:p-8 lg:col-span-7">
          <Suspense fallback={<p className="text-sm text-fog">Loading the enquiry form.</p>}>
            <ContactForm tone="dark" />
          </Suspense>
        </Reveal>
      </div>
    </Section>
  );
}
