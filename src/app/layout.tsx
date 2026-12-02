import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { UtmKeeper } from "@/components/utm-keeper";
import { SITE } from "@/lib/site";
import { liveSections } from "@/lib/sections";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "OpenMedina: Open government for Medina County, Ohio",
    template: "%s | OpenMedina",
  },
  description: SITE.description,
  applicationName: SITE.name,
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/logo.svg", type: "image/svg+xml" },
      { url: "/logo-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    url: SITE.url,
    siteName: SITE.name,
    title: "OpenMedina: Open government for Medina County, Ohio",
    description: SITE.description,
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "OpenMedina, open government for Medina County, Ohio" }],
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "OpenMedina: Open government for Medina County, Ohio",
    description: SITE.description,
    images: ["/og-image.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE.url}/#organization`,
      name: SITE.name,
      url: SITE.url,
      logo: `${SITE.url}/logo-512.png`,
      description: SITE.description,
      areaServed: { "@type": "AdministrativeArea", name: "Medina County, Ohio" },
      parentOrganization: { "@type": "Organization", name: "Telep IO LLC", url: "https://telep.io" },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      url: SITE.url,
      description: SITE.description,
      publisher: { "@id": `${SITE.url}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: `${SITE.url}/search?q={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1f4d",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col bg-[var(--background)] text-[var(--foreground)]">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Nav links={liveSections().map(({ href, label }) => ({ href, label }))} />
        <main id="main" className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
        <Footer />
        <UtmKeeper />
      </body>
    </html>
  );
}
