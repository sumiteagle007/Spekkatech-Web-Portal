import { PageHero } from "@/components/layout/page-hero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Spekka Technologies handles information submitted through this website.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        lede="This policy describes how information submitted through this website is handled."
      />
      <section className="py-16 md:py-20">
        <div className="container-x">
          <div className="glass-1 prose-spekka max-w-3xl rounded-2xl p-6 md:p-8">
            <h2>Information you send us</h2>
            <p>
              When you use the contact form, we receive the name, business email, company, phone number, area of interest
              and project description you choose to provide. We email a verification code to that business email before the
              enquiry is accepted. We use that information only to respond to your enquiry and to discuss the work you have
              described.
            </p>
            <h2>Email delivery and verification</h2>
            <p>
              Verification codes and enquiry messages are sent through Resend, an email delivery processor. The enquiry
              email uses your business email as the reply-to address so the team can respond. If a webhook is configured,
              the same enquiry fields may also be posted to that HTTPS endpoint after the email is sent.
            </p>
            <h2>Technical data used to protect the form</h2>
            <p>
              The site uses your IP address, taken from the hosting platform, to limit how often verification codes and
              enquiries can be sent. A short-lived cookie binds a verification challenge to the browser that requested it.
              These controls exist to reduce mail abuse and repeated submissions.
            </p>
            <h2>What we do not do</h2>
            <p>
              This website does not sell personal information. It does not use the contact form to build a marketing list.
              Analytics and advertising trackers are not part of this site.
            </p>
            <h2>How long information is kept</h2>
            <p>
              Enquiry details are kept only for as long as needed to respond and, where a conversation continues, to manage
              that relationship. Rate-limit counters and verification challenges expire within minutes. You may ask for your
              enquiry to be deleted.
            </p>
            <h2>Contact</h2>
            <p>
              {site.contact.email
                ? `Privacy questions can be sent to ${site.contact.email}.`
                : "Privacy questions can be sent through the contact form on this website."}
            </p>
            <p>This policy applies to {site.name} and to this website.</p>
          </div>
        </div>
      </section>
    </>
  );
}
