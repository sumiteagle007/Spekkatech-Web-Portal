/**
 * Site-wide configuration for Spekka Technologies.
 *
 * Everything a non-developer is likely to edit lives in `src/content`.
 * Values that are not yet known are left as `null` / empty and the UI simply
 * omits them, so nothing on the site is invented.
 */

export type ContactDetails = {
  /** Public enquiries address, e.g. "hello@example.com". Shown on Contact and in the footer. */
  email: string | null;
  /** Public phone number in international format. */
  phone: string | null;
  /** Postal address lines. */
  address: string[] | null;
};

export type SocialLink = { label: string; href: string };

export const site = {
  name: "Spekka Technologies",
  shortName: "Spekka",
  tagline: "Technology That Moves Businesses Forward.",
  subTagline: "Engineering Intelligent Solutions. Transforming the Future.",
  description:
    "Spekka Technologies combines innovation, intelligent engineering and advanced digital capabilities to help organizations simplify complexity, accelerate transformation and build a smarter future.",
  footerIntro:
    "An innovation-driven technology company engineering intelligent, scalable and business-oriented solutions.",

  /**
   * Review mode.
   *
   * While `true`, the site labels every offering that has not been confirmed by
   * Spekka Technologies as "Proposed", and shows short review notes next to
   * illustrative content. Confirm items by changing their `status` in the
   * content files; set this to `false` to hide all review annotations.
   */
  reviewMode: true as boolean,

  contact: {
    email: null,
    phone: null,
    address: null,
  } as ContactDetails,

  /** Add verified profiles here, e.g. { label: "LinkedIn", href: "https://…" }. */
  social: [] as SocialLink[],
} as const;

/**
 * Canonical origin used for sitemap, robots and canonical URLs.
 * NEXT_PUBLIC_SITE_URL overrides the production domain when it is set.
 */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://spekkatech.com").replace(/\/+$/, "");
export const hasCanonicalOrigin = true;

export type NavItem = { label: string; href: string; description: string };

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about", description: "Who we are and how we think" },
  { label: "Solutions", href: "/solutions", description: "Capabilities across the technology lifecycle" },
  { label: "Products", href: "/products", description: "Platforms and applications we build" },
  { label: "Industries", href: "/industries", description: "Where our technology is applied" },
  { label: "Innovation & AI", href: "/innovation", description: "Intelligence in the modern enterprise" },
  { label: "Insights", href: "/insights", description: "Perspectives from our engineers" },
];

export const contactNav: NavItem = {
  label: "Contact",
  href: "/contact",
  description: "Start a conversation",
};

export type OfferingStatus = "available" | "proposed";
