import type { Metadata, Viewport } from "next";
import {
  IBM_Plex_Sans,
  IBM_Plex_Sans_Arabic,
  JetBrains_Mono,
  Syne,
} from "next/font/google";

import "./globals.css";
import "./portfolio.css";
import { Nav } from "@/components/portfolio/nav";
import { SiteEffects } from "@/components/portfolio/site-effects";
import { social } from "@/data/social";
import { JsonLd } from "@/components/json-ld";
import { site } from "@/lib/site";

const body = IBM_Plex_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-body",
});

const display = Syne({
  weight: ["500", "700", "800"],
  subsets: ["latin"],
  variable: "--font-display",
});

const mono = JetBrains_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-mono",
});

const arabic = IBM_Plex_Sans_Arabic({
  weight: ["500", "700"],
  subsets: ["arabic"],
  variable: "--font-ar",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s — ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Mohammed Aljefri",
    "UI Engineer",
    "Product Designer",
    "Frontend Developer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "RTL Arabic UI",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: site.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    creator: site.twitter,
    site: site.twitter,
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
};

export const viewport: Viewport = {
  themeColor: site.themeColor,
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${body.variable} ${display.variable} ${mono.variable} ${arabic.variable}`}
    >
      <body className={body.className}>
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Person",
                "@id": `${site.url}/#person`,
                name: site.name,
                url: site.url,
                jobTitle: site.jobTitle,
                image: `${site.url}/brand/icon-512.png`,
                sameAs: site.sameAs,
              },
              {
                "@type": "WebSite",
                "@id": `${site.url}/#website`,
                name: site.name,
                url: site.url,
                inLanguage: "en",
                publisher: { "@id": `${site.url}/#person` },
              },
            ],
          }}
        />
        <SiteEffects />
        <Nav />
        {children}

        <footer className="pf-footer pf-mono">
          <span>© {new Date().getFullYear()} Mohammed Aljefri</span>
          <span style={{ display: "flex", gap: 20 }}>
            {social.map(({ label, link }) => (
              <a key={label} href={link} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            ))}
          </span>
        </footer>
      </body>
    </html>
  );
}
