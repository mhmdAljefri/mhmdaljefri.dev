const ITEMS = [
  "Interactive UI",
  "Design systems",
  "Next.js",
  "Motion",
  "Product thinking",
  "عربي / English",
];

export function Marquee() {
  // Rendered twice so the -50% loop is seamless.
  const run = [...ITEMS, ...ITEMS];

  return (
    <div className="pf-marquee" aria-hidden="true">
      <div>
        {run.map((item, i) => (
          <span key={i} style={{ color: "inherit", margin: 0 }}>
            {item}
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
