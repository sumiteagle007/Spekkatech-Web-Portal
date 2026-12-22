import type { Metadata } from "next";

import { hasCanonicalOrigin, site, siteUrl } from "@/content/site";

/**
 * Builds consistent per-page metadata, including the canonical URL and og:url.
 */
export function pageMeta({
  title,
  description,
  path,
  type = "website",
}: {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}): Metadata {
  const fullTitle = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: path === "/" ? { absolute: title } : title,
    description,
    alternates: hasCanonicalOrigin ? { canonical: path } : undefined,
    openGraph: {
      title: fullTitle,
      description,
      siteName: site.name,
      type,
      locale: "en",
      url: hasCanonicalOrigin ? path : undefined,
    },
    twitter: {
      title: fullTitle,
      description,
    },
  };
}

export function organizationJsonLd() {
  const sameAs = site.social.map((s) => s.href);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": hasCanonicalOrigin ? `${siteUrl}/#organization` : undefined,
        name: site.name,
        description: site.description,
        slogan: site.tagline,
        url: hasCanonicalOrigin ? siteUrl : undefined,
        logo: hasCanonicalOrigin ? `${siteUrl}/brand/icon-512.png` : undefined,
        email: site.contact.email ?? undefined,
        telephone: site.contact.phone ?? undefined,
        sameAs: sameAs.length ? sameAs : undefined,
        knowsAbout: [
          "Artificial intelligence",
          "Enterprise software",
          "Business process automation",
          "Digital transformation",
          "Healthcare automation",
          "Revenue cycle management",
        ],
      },
      {
        "@type": "WebSite",
        "@id": hasCanonicalOrigin ? `${siteUrl}/#website` : undefined,
        name: site.name,
        url: hasCanonicalOrigin ? siteUrl : undefined,
        inLanguage: "en",
        publisher: hasCanonicalOrigin ? { "@id": `${siteUrl}/#organization` } : undefined,
      },
    ],
  };
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
