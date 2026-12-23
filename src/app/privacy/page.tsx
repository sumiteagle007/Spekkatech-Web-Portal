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
      <section className="bg-white py-16 md:py-24">
        <div className="container-x prose-spekka max-w-3xl">
          <h2>Information you send us</h2>
          <p>
            When you use the contact form, we receive the name, business email, company, phone number, area of interest
            and project description you choose to provide. We email a verification code to that business email before the
            enquiry is accepted. We use that information only to respond to your enquiry and to discuss the work you have
            described.
          </p>
          <h2>What we do not do</h2>
          <p>
            This website does not sell personal information. It does not use the contact form to build a marketing list.
            Analytics and advertising trackers are not part of this site.
          </p>
          <h2>How long information is kept</h2>
          <p>
            Enquiry details are kept only for as long as needed to respond and, where a conversation continues, to manage
            that relationship. You may ask for your enquiry to be deleted.
          </p>
          <h2>Contact</h2>
          <p>
            {site.contact.email
              ? `Privacy questions can be sent to ${site.contact.email}.`
              : "Privacy questions can be sent through the contact form on this website."}
          </p>
          <p>This policy applies to {site.name} and to this website.</p>
        </div>
      </section>
    </>
  );
}
