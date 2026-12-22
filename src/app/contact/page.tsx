import { ContactSection } from "@/components/sections/contact-section";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Contact Us",
  description:
    "Have a technology challenge or an ambitious idea? Contact Spekka Technologies to explore how we can help bring it to life.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactSection page />;
}
