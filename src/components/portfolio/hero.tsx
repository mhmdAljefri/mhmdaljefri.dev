"use client";

import * as React from "react";

function Title({ as: Tag }: { as: "h1" | "div" }) {
  return (
    <Tag className="pf-h1">
      <span className="w">
        <span>Mohammed</span>
      </span>
      <span className="w">
        <span>Aljefri</span>
      </span>
    </Tag>
  );
}

/**
 * The hero has two stacked layers. The top one is clipped to a circle that
 * follows the cursor and shows the "blueprint" of the design underneath.
 */
export function Hero() {
  const xray = React.useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    xray.current?.style.setProperty("--x", `${e.clientX - r.left}px`);
    xray.current?.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <section className="pf-hero" onMouseMove={onMove}>
      <div className="layer">
        <Title as="h1" />
        <p className="pf-sub">
          I <b>design</b> interfaces and <b>engineer</b> them — interactive UI
          and products that solve the actual problem.
        </p>
      </div>

      <div ref={xray} className="layer pf-xray" aria-hidden="true">
        <Title as="div" />
        <p className="pf-sub pf-mono" style={{ color: "var(--pf-bg)", fontSize: 13 }}>
          {'<Lead maxW="520" color="mute">…</Lead>'}
        </p>
        <div className="guide" style={{ left: "4vw", right: "4vw", top: "calc(50% - 22vh)", height: 1 }} />
        <div className="guide" style={{ left: "4vw", top: 0, bottom: 0, width: 1 }} />
        <span className="note pf-mono" style={{ left: "calc(4vw + 8px)", top: "calc(50% - 22vh - 26px)" }}>
          font: Syne 800 · 8.4vw · lh .86
        </span>
        <span className="note pf-mono" style={{ left: "calc(4vw + 8px)", bottom: "16vh" }}>
          padding-inline: 4vw
        </span>
        <div className="code pf-mono">
          {`<Hero>
  <Title split="words" stagger={0.12}>
    Mohammed Aljefri
  </Title>
</Hero>`}
        </div>
      </div>

      <div className="pf-hint pf-mono">
        <i />
        MOVE YOUR CURSOR — SEE THE BLUEPRINT
      </div>
    </section>
  );
}
