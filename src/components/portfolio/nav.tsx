"use client";

import * as React from "react";
import Link from "next/link";
import { Magnetic } from "./magnetic";
import { Logo } from "./logo";

const links = [
  { href: "/#companies", label: "Companies", hideSm: true },
  { href: "/#work", label: "Work" },
  { href: "/#writing", label: "Writing", hideSm: true },
  { href: "/#contact", label: "Contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`pf-nav pf-display${scrolled ? " is-scrolled" : ""}`}
      aria-label="Main"
    >
      <Link href="/" title="Mohammed Aljefri" className="pf-logo">
        <Logo />
      </Link>
      <div className="links">
        {links.map(({ href, label, hideSm }) => (
          <Magnetic key={href}>
            <Link href={href} className={hideSm ? "hide-sm" : undefined}>
              {label}
            </Link>
          </Magnetic>
        ))}
      </div>
    </nav>
  );
}
