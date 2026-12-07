import { ImageResponse } from "next/og";

/**
 * Favicon: a black "F" on white, in the same serif as the page, at 64px so it
 * stays legible when a browser downscales it to 16px.
 *
 * A route handler for the same reason as `og.png`. See the note there.
 */

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#ffffff",
          color: "#000000",
          fontFamily: "Times New Roman, serif",
          fontSize: 54,
          fontWeight: 700,
        }}
      >
        F
      </div>
    ),
    { width: 64, height: 64 },
  );
}
