import * as React from "react";

type LogoProps = React.SVGProps<SVGSVGElement> & { title?: string };

// MA monogram: a tall A whose inner V turns the shape into an M.
// Uses currentColor, so it follows the surrounding text colour.
export function Logo({ title = "Mohammed Aljefri", ...props }: LogoProps) {
  return (
    <svg
      viewBox="20 40 216 186"
      fill="currentColor"
      role="img"
      aria-label={title}
      {...props}
    >
      <path d="M55.25 222.00 L128.00 96.00 L200.75 222.00 L230.77 222.00 L128.00 44.00 L25.23 222.00Z" />
      <path d="M74.65 136.40 L110.26 222.00 L145.74 222.00 L181.35 136.40 L167.50 112.41 L128.00 207.36 L88.50 112.41Z" />
    </svg>
  );
}
