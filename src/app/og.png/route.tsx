import { ImageResponse } from "next/og";
import { site } from "@/content/site";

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
 * It matches the page: white, black serif text, one grey rule. No gradient, no
 * grid, no webfont request during the build.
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
          justifyContent: "center",
          background: "#ffffff",
          color: "#000000",
          padding: "0 96px",
          fontFamily: "Times New Roman, serif",
        }}
      >
        <div style={{ fontSize: 96, fontWeight: 700 }}>{site.name}</div>
        <div
          style={{
            width: "100%",
            height: 1,
            background: "#cccccc",
            margin: "28px 0",
          }}
        />
        <div style={{ fontSize: 38, color: "#333333" }}>{site.role}</div>
        <div
          style={{ fontSize: 38, color: "#333333" }}
        >{`Co-founder of ${site.company.name}`}</div>
        <div style={{ fontSize: 28, color: "#555555", marginTop: 36 }}>
          felix-du.com
        </div>
      </div>
    ),
    SIZE,
  );
}
