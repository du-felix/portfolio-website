import { ImageResponse } from "next/og";

/**
 * Social share card, rendered once at build time to `out/og.png`.
 *
 * Why a route handler at `og.png` instead of the usual `opengraph-image.tsx`
 * convention: under `output: export` that convention writes an *extension-less*
 * file (`out/opengraph-image`). Plain static hosts then serve it as
 * `application/octet-stream`, and the Facebook / X / LinkedIn scrapers refuse to
 * render a card from that. Naming the route `og.png` produces a real `.png` on
 * disk, which every host serves with the correct content type.
 *
 * Built from layout primitives and a system sans rather than a fetched webfont:
 * a network request during `next build` is a build that can fail offline or in
 * CI, and the design doesn't need the exact display face at this size.
 */

export const dynamic = "force-static";

const SIZE = { width: 1200, height: 630 };

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#07080A",
          color: "#EDEEF0",
          padding: "64px 72px",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Blueprint grid, drawn as a repeating gradient. */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(to right, rgba(237,238,240,.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(237,238,240,.055) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ width: 14, height: 14, background: "#FF3B0F" }} />
          <div
            style={{
              fontSize: 20,
              letterSpacing: 5,
              textTransform: "uppercase",
              color: "#71767D",
            }}
          >
            Portfolio / 2026
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 186,
              fontWeight: 800,
              letterSpacing: -8,
              lineHeight: 0.85,
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            Felix Du
          </div>
          <div style={{ marginTop: 26, fontSize: 33, display: "flex" }}>
            Computer Science @ ETH Zürich · Co-founder, CampOne GmbH
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(237,238,240,.14)",
            paddingTop: 26,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 8,
              fontSize: 21,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "#71767D",
            }}
          >
            <div style={{ display: "flex" }}>Winner — SwissHacks 2026</div>
            <div style={{ display: "flex" }}>Case Winner — START Hack 2026</div>
          </div>
          <div
            style={{
              fontSize: 26,
              letterSpacing: 3,
              color: "#FF3B0F",
              textTransform: "uppercase",
              display: "flex",
            }}
          >
            felix-du.com
          </div>
        </div>
      </div>
    ),
    SIZE,
  );
}
