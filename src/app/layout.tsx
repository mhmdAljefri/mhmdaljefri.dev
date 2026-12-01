import type { Metadata } from "next";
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
  title: "Mohammed Aljefri — Designer and developer",
  description:
    "Mohammed Aljefri designs and engineers interactive UI and products for teams across the Gulf.",
  keywords: [
    "UI Engineer",
    "Product Designer",
    "Frontend Developer",
    "Reactjs Developer",
    "Nextjs Developer",
    "Typescript Developer",
    "RTL Arabic UI",
  ],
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
