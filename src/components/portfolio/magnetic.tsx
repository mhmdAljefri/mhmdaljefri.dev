"use client";

import * as React from "react";

/** Pulls its child toward the cursor while hovered. */
export function Magnetic({
  children,
  strength = 0.4,
}: {
  children: React.ReactElement;
  strength?: number;
}) {
  const ref = React.useRef<HTMLSpanElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left - r.width / 2) * strength;
    const y = (e.clientY - r.top - r.height / 2) * strength;
    el.style.transform = `translate(${x}px, ${y}px)`;
    const inner = el.firstElementChild as HTMLElement | null;
    if (inner) inner.style.transform = `translate(${x * 0.4}px, ${y * 0.4}px)`;
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    const inner = el.firstElementChild as HTMLElement | null;
    if (inner) inner.style.transform = "";
  };

  return (
    <span
      ref={ref}
      className="pf-magnetic"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </span>
  );
}
