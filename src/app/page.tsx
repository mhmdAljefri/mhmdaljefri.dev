import { Hero } from "@/components/portfolio/hero";
import { Marquee } from "@/components/portfolio/marquee";
import { Companies } from "@/components/portfolio/companies";
import { Work } from "@/components/portfolio/work";
import { Bilingual } from "@/components/portfolio/bilingual";
import { Writing } from "@/components/portfolio/writing";
import { Contact } from "@/components/portfolio/contact";

export default function Home() {
  return (
    <main className="pf">
      <Hero />
      <Marquee />
      <Companies />
      <Work />
      <Bilingual />
      <Writing />
      <Contact />
    </main>
  );
}
