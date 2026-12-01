"use client";

import * as React from "react";
import Image from "next/image";
import projectsData from "@/data/projects.json";

const projects = projectsData.list;

/** Project list; a screenshot of the hovered project trails the cursor. */
export function Work() {
  const [active, setActive] = React.useState<number | null>(null);
  const peek = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    let mx = 0;
    let my = 0;
    let px = 0;
    let py = 0;
    let vx = 0;
    let frame = 0;

    const onMove = (e: MouseEvent) => {
      vx = e.clientX - mx;
      mx = e.clientX;
      my = e.clientY;
    };

    const loop = () => {
      px += (mx - px) * 0.1;
      py += (my - py) * 0.1;
      vx *= 0.9;
      const el = peek.current;
      if (el) {
        el.style.left = `${px}px`;
        el.style.top = `${py}px`;
        el.style.rotate = `${Math.max(-10, Math.min(10, vx * 0.4))}deg`;
      }
      frame = requestAnimationFrame(loop);
    };

    // Scrolling moves rows under a still pointer without firing mouse
    // events, so re-check which row (if any) is under the cursor.
    const onScroll = () => {
      const row = document
        .elementFromPoint(mx, my)
        ?.closest<HTMLElement>(".pf-work [data-index]");
      setActive(row ? Number(row.dataset.index) : null);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    frame = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="pf-work" id="work">
      <div className="pf-eyebrow pf-mono">
        <span>Selected work</span>
        <span>({String(projects.length).padStart(2, "0")})</span>
      </div>

      <div className="pf-list" onMouseLeave={() => setActive(null)}>
        {projects.map((project, i) => (
          <a
            key={project.link}
            className="pf-row pf-reveal"
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VIEW"
            data-index={i}
            onMouseEnter={() => setActive(i)}
          >
            <span className="n pf-mono">{String(i + 1).padStart(2, "0")}</span>
            <span className="t">{project.name}</span>
            <span className="s pf-mono">{project.tags.slice(0, 2).join(" · ")}</span>
          </a>
        ))}
      </div>

      <div
        ref={peek}
        className={`pf-peek${active !== null ? " is-on" : ""}`}
        aria-hidden="true"
      >
        {projects.map((project, i) => (
          <Image
            key={project.image}
            src={project.image}
            alt=""
            fill
            sizes="480px"
            className={active === i ? "is-on" : undefined}
          />
        ))}
      </div>
    </section>
  );
}
