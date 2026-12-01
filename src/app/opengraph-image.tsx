import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Mohammed Aljefri — Designer and developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const BG = "#0e0e10";
const FG = "#f2efe8";
const MUTE = "#8a877f";
const ACCENT = "#c8ff3d";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: 80,
          background: BG,
          color: FG,
        }}
      >
        <svg viewBox="20 40 216 186" width="128" height="110" fill={FG}>
          <path d="M55.25 222.00 L128.00 96.00 L200.75 222.00 L230.77 222.00 L128.00 44.00 L25.23 222.00Z" />
          <path d="M74.65 136.40 L110.26 222.00 L145.74 222.00 L181.35 136.40 L167.50 112.41 L128.00 207.36 L88.50 112.41Z" />
        </svg>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 96,
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1,
              textTransform: "uppercase",
            }}
          >
            Mohammed Aljefri
          </div>
          <div style={{ display: "flex", alignItems: "center", marginTop: 28, fontSize: 34, color: MUTE }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: ACCENT, marginRight: 16 }} />
            Designer and developer · mhmdaljefri.dev
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
