"use client";

import { site } from "@/content/site";

/**
 * Full-bleed credential ticker.
 *
 * This is where the awards get their moment. Rather than filing them in a list
 * nobody scrolls to, they run across the page at display size — the loudest
 * element on the site, and the first thing after the name.
 *
 * Two counter-scrolling rows create a shear that a single row can't; the top
 * row is outlined and the bottom solid, so they read as one object rather than
 * two repeats.
 *
 * The looping mechanism: the track holds two identical copies of the content
 * and translates -50%, which lands exactly one copy over the other regardless
 * of how wide the content ends up. Hovering pauses it so it stays readable.
 */

function Row({
  reverse = false,
  outline = false,
  duration,
}: {
  reverse?: boolean;
  outline?: boolean;
  duration: number;
}) {
  const items = [...site.ticker, ...site.ticker];

  return (
    <div className="marquee flex overflow-hidden">
      <div
        className="marquee-track flex shrink-0 items-center whitespace-nowrap"
        data-reverse={reverse}
        style={{ ["--marquee-duration" as string]: `${duration}s` }}
      >
        {items.map((item, i) => (
          <span key={i} className="flex shrink-0 items-center">
            <span
              className="display-lg px-6 sm:px-9"
              style={
                outline
                  ? {
                      color: "transparent",
                      WebkitTextStroke: "1px rgba(237,238,240,.42)",
                    }
                  : undefined
              }
            >
              {item}
            </span>
            {/* Signal-red separator lozenge. */}
            <span
              aria-hidden="true"
              className="h-2 w-2 shrink-0 rotate-45 bg-signal"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Ticker() {
  return (
    <section
      aria-label="Awards and current roles"
      className="relative z-20 border-y border-bone/10 bg-void/60 py-6 backdrop-blur-sm sm:py-9"
    >
      {/*
        A screen-reader-friendly plain list of the same facts. The visual rows
        are duplicated for the loop, so exposing them directly would read every
        award twice.
      */}
      <ul className="sr-only">
        {site.ticker.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>

      <div aria-hidden="true" className="flex flex-col gap-2 sm:gap-3">
        <Row duration={52} outline />
        <Row duration={64} reverse />
      </div>

      {/* Edge fades so the type dissolves into the page instead of being cut
          off by the viewport. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-void to-transparent sm:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-void to-transparent sm:w-40"
      />
    </section>
  );
}
