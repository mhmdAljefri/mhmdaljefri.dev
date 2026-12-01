import { Magnetic } from "./magnetic";
import { social } from "@/data/social";

export function Contact() {
  const linkedin = social.find((s) => s.label === "LinkedIn")!;

  return (
    <section className="pf-contact" id="contact">
      <h2 className="pf-reveal">
        Got a hard
        <br />
        UI problem?
      </h2>

      <Magnetic strength={0.45}>
        <a
          className="pf-cta"
          href={linkedin.link}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="SAY HI"
        >
          <span>Let&apos;s talk →</span>
        </a>
      </Magnetic>

      <div className="pf-social pf-mono">
        {social.map(({ label, link }) => (
          <a key={label} href={link} target="_blank" rel="noopener noreferrer">
            {label} ↗
          </a>
        ))}
      </div>
    </section>
  );
}
