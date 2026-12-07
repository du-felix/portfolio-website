import type { Metadata, Viewport } from "next";
import { site } from "@/content/site";
import { siteSchema } from "@/lib/schema";
import "./globals.css";

/* --------------------------------------------------------------------------
   No webfonts. Every face the site uses (Times, and the serif fallbacks) ships
   with the operating system, so there is no font request, no swap, and no
   layout shift to engineer around.
   -------------------------------------------------------------------------- */

/* --------------------------------------------------------------------------
   METADATA
   -------------------------------------------------------------------------- */
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.seo.title,
    template: `%s | ${site.name}`,
  },
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  // Tells Google this domain is the canonical home for this content, so the
  // ranking signal isn't split between www/non-www or trailing-slash variants.
  alternates: { canonical: "/" },
  // Generated at build time by src/app/og.png/route.tsx and icon.png/route.tsx.
  icons: {
    icon: [{ url: "/icon.png", type: "image/png", sizes: "64x64" }],
    apple: [{ url: "/icon.png", sizes: "64x64" }],
  },
  openGraph: {
    type: "profile",
    firstName: "Felix",
    lastName: "Du",
    username: "felixdu",
    url: site.url,
    siteName: `${site.name}, Portfolio`,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_US",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Felix Du: Computer Science @ ETH Zürich",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "technology",
  // TODO(felix): after adding the domain in Google Search Console, paste the
  // verification token here (or verify by DNS and delete this block).
  // verification: { google: "your-token" },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        {/*
          Structured data. Inlined in the server-rendered HTML so crawlers see
          it without executing any JavaScript.
        */}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema()) }}
        />
      </body>
    </html>
  );
}
