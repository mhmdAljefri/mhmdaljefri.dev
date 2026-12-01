import { social } from "@/data/social";

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://mhmdaljefri.dev").replace(/\/$/, ""),
  name: "Mohammed Aljefri",
  title: "Mohammed Aljefri — Designer and developer",
  description:
    "Mohammed Aljefri designs and engineers interactive UI and products for teams across the Gulf.",
  jobTitle: "Designer and developer",
  twitter: "@mhmdaljefri",
  locale: "en_US",
  themeColor: "#0e0e10",
  sameAs: social.map((s) => s.link),
};

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();
