"use client";

import * as React from "react";
import { usePathname } from "next/navigation";

/**
 * Global interaction layer: the custom cursor (fine pointers only) and
 * scroll-reveal for any element with the `pf-reveal` class.
 * Elements with `data-cursor="LABEL"` grow the cursor and show the label.
 */
export function SiteEffects() {
  const pathname = usePathname();
  const dot = React.useRef<HTMLDivElement>(null);
  const label = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const media = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!media.matches) return;

    const root = document.documentElement;
    root.classList.add("has-cursor");

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let cx = mx;
    let cy = my;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as Element | null)?.closest<HTMLElement>(
        "[data-cursor]"
      );
      if (target) {
        if (label.current) label.current.textContent = target.dataset.cursor ?? "";
        dot.current?.classList.add("is-big");
      } else {
        dot.current?.classList.remove("is-big");
      }
    };

    const loop = () => {
      cx += (mx - cx) * 0.22;
      cy += (my - cy) * 0.22;
      const t = `translate(${cx}px, ${cy}px) translate(-50%, -50%)`;
      if (dot.current) dot.current.style.transform = t;
      if (label.current) label.current.style.transform = t;
      frame = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseover", onOver);
    frame = requestAnimationFrame(loop);

    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseover", onOver);
      cancelAnimationFrame(frame);
    };
  }, []);

  React.useEffect(() => {
    dot.current?.classList.remove("is-big");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        }),
      { threshold: 0.15 }
    );

    const watched = new WeakSet<Element>();
    const scan = () => {
      document
        .querySelectorAll<HTMLElement>(".pf-reveal:not(.is-in)")
        .forEach((el, i) => {
          if (watched.has(el)) return;
          watched.add(el);
          el.style.transitionDelay = `${(i % 5) * 0.07}s`;
          io.observe(el);
        });
    };

    // React can replace nodes after this effect runs (hydration, refresh,
    // client navigation), so keep picking up new reveal elements.
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    scan();

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);

  return (
    <>
      <div ref={dot} className="pf-cursor" aria-hidden="true" />
      <div ref={label} className="pf-cursor-label pf-mono" aria-hidden="true" />
    </>
  );
}
