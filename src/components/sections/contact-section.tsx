import { Suspense } from "react";

import { Reveal, SplitText } from "@/components/motion/reveal";
import { ContactForm } from "@/components/sections/contact-form";
import { Eyebrow, Section } from "@/components/ui/section";
import { site } from "@/content/site";

export function ContactSection({ compact = false, page = false }: { compact?: boolean; page?: boolean }) {
  const { email, phone, address } = site.contact;

  return (
    <Section
      id="contact"
      labelledBy="contact-heading"
      className={page ? "pt-32 pb-16 md:pt-40 md:pb-20" : compact ? "py-16 md:py-20" : undefined}
    >
      <div className="container-x relative grid gap-8 lg:grid-cols-12 lg:gap-6">
        <div className="lg:col-span-5">
          <Reveal y={8}>
            <Eyebrow>Contact</Eyebrow>
          </Reveal>
          <SplitText as={page ? "h1" : "h2"} id="contact-heading" text="Let's Build What's Next." className="display-2 mt-6" />
          <Reveal delay={0.12}>
            <p className="lede mt-6 text-fg-secondary">
              Have a technology challenge or an ambitious idea? Let&rsquo;s explore how Spekka Technologies can help bring
              it to life.
            </p>
          </Reveal>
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
        </div>
        <Reveal className="glass-2 rounded-2xl p-4 sm:p-6 lg:col-span-7">
          <Suspense fallback={<p className="text-[16px] leading-6 text-fg-secondary">Loading the enquiry form.</p>}>
            <ContactForm tone="dark" />
          </Suspense>
        </Reveal>
      </div>
    </Section>
  );
}
