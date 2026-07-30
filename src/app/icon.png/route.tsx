import { ImageResponse } from "next/og";

/**
 * Favicon: the reticle from the custom cursor, at 64px so it stays crisp when
 * a browser downscales it to 16px. Reusing the site's own mark rather than
 * initials means the tab reads as this site specifically, and a ring-and-dot
 * survives 16px where letterforms wouldn't.
 *
 * A route handler for the same reason as `og.png` — see the note there.
 */

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#07080A",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: "50%",
            border: "4px solid #EDEEF0",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 16,
              height: 16,
              borderRadius: "50%",
              background: "#FF3B0F",
            }}
          />
        </div>
      </div>
    ),
    { width: 64, height: 64 },
  );
}
