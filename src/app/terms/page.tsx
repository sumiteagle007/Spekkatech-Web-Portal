import { PageHero } from "@/components/layout/page-hero";
import { site } from "@/content/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms & Conditions",
  description: "Terms for using the Spekka Technologies website.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms & Conditions"
        lede="These terms cover use of this website. They are not a contract for professional services."
      />
      <section className="py-16 md:py-20">
        <div className="container-x">
          <div className="glass-1 prose-spekka max-w-3xl rounded-2xl p-6 md:p-8">
            <h2>Using this website</h2>
            <p>
              This website is provided by {site.name} so that visitors can learn about the company and start a conversation.
              You may browse it for that purpose. You may not attempt to disrupt the site, submit automated enquiries, or
              use its content in a way that misrepresents Spekka Technologies.
            </p>
            <h2>Information on this site</h2>
            <p>
              Pages describe the company, its areas of work and its perspectives. Some solution categories and industry
              applications are marked as proposed until they are confirmed. Nothing on this site is an offer, a quotation or
              a guarantee of a particular result.
            </p>
            <h2>Enquiries</h2>
            <p>
              Sending the contact form does not create a client relationship. A project begins only when both parties agree
              the scope and terms of the work in writing.
            </p>
            <h2>Intellectual property</h2>
            <p>
              The Spekka Technologies name, logo and the content of this website belong to {site.name} unless stated
              otherwise. The logo may not be altered or reused without permission.
            </p>
            <h2>Changes</h2>
            <p>These terms may be updated as the website and the company develop. The current version is the one published here.</p>
          </div>
        </div>
      </section>
    </>
  );
}
