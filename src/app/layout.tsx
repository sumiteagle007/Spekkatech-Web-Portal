import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Sora } from "next/font/google";

import { Ambient } from "@/components/layout/ambient";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { MotionProvider } from "@/components/motion/motion-provider";
import { hasCanonicalOrigin, site, siteUrl } from "@/content/site";
import { serializeJsonLd, organizationJsonLd } from "@/lib/seo";

import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const sora = Sora({ variable: "--font-sora", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: hasCanonicalOrigin ? new URL(siteUrl) : undefined,
  title: {
    default: `${site.name} | ${site.tagline.replace(/\.$/, "")}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "Spekka Technologies",
    "enterprise software",
    "artificial intelligence",
    "intelligent automation",
    "digital transformation",
    "healthcare automation",
    "revenue cycle management",
    "RCM",
    "KaryaHR",
    "ABsquareHR",
    "HR technology",
  ],
  openGraph: {
    title: `${site.name} | ${site.tagline.replace(/\.$/, "")}`,
    description: site.description,
    siteName: site.name,
    type: "website",
    locale: "en",
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#090B10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const ogImage = hasCanonicalOrigin ? `${siteUrl}/og.jpg` : "/og.jpg";

  return (
    <html lang="en" className={`${inter.variable} ${sora.variable} ${jetbrains.variable} dark h-full antialiased`}>
      <head>
        {/* Link preview image. Kept as literal tags so the path resolves on any host. */}
        <meta property="og:image" content={ogImage} />
        <meta property="og:image:type" content="image/jpeg" />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${site.name}: ${site.tagline}`} />
        <meta name="twitter:card" content="summary_large_image" />
        <meta property="twitter:image" content={ogImage} />
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body className="relative flex min-h-full flex-col bg-canvas text-fg">
        <Ambient />
        <a
          href="#main"
          className="sr-only z-[100] rounded-lg bg-brand-blue px-4 py-2 text-[16px] leading-6 font-medium text-white focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </MotionProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
