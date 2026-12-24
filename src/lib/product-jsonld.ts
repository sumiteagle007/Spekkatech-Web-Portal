import { products } from "@/content/products";
import { site, siteUrl } from "@/content/site";

export function productsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": products.map((product) => {
      const url = `${siteUrl}/products#${product.slug}`;
      const software = {
        "@type": "SoftwareApplication",
        "@id": url,
        name: product.name,
        description: product.description,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url,
        publisher: {
          "@type": "Organization",
          name: site.name,
          url: siteUrl,
        },
      };

      if (!product.video) return software;

      return [
        software,
        {
          "@type": "VideoObject",
          name: product.video.title,
          description: product.video.description,
          thumbnailUrl: `${siteUrl}${product.video.poster}`,
          contentUrl: `${siteUrl}${product.video.src}`,
          encodingFormat: "video/mp4",
          duration: product.video.duration,
          uploadDate: "2026-12-25",
          isFamilyFriendly: true,
        },
      ];
    }).flat(),
  };
}
