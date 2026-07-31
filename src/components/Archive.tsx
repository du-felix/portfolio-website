"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { SectionHead } from "./Projects";
import { Photo } from "./Photo";

/**
 * The archive: a horizontal contact sheet.
 *
 * A conventional photo grid would fight everything else on this page — it reads
 * as a gallery, and the rest of the site reads as an instrument. A filmstrip
 * doesn't: every frame shares one height and keeps its own aspect ratio, so the
 * varying widths give the strip the ragged rhythm of a real contact sheet, and
 * the row of numbered frames matches the numbered rows in Work and Recognition.
 *
 * It also solves a practical problem. Nine photos stacked vertically would add
 * a screen and a half of scrolling to a page whose whole argument is economy.
 * Off to the side, they cost one screen and reward anyone who wants them.
 */
export function Archive() {
  const strip = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [canScroll, setCanScroll] = useState(false);

  // Track horizontal position to drive the progress rule under the strip.
  useEffect(() => {
    const el = strip.current;
    if (!el) return;
    const update = () => {
      const max = el.scrollWidth - el.clientWidth;
      setCanScroll(max > 8);
      setProgress(max > 0 ? el.scrollLeft / max : 0);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section
      id="archive"
      className="relative z-20 scroll-mt-14 py-24 sm:py-36"
    >
      <div className="mx-auto w-full max-w-[1600px] px-5 sm:px-8">
        <SectionHead
          index="04"
          title="Archive"
          aside="Stages, teams, and the parts of a hackathon nobody photographs on purpose."
        />
      </div>

      {/*
        Full-bleed: the strip runs off both edges of the viewport so it reads as
        a continuing reel rather than a boxed-in widget. The leading padding
        keeps the first frame aligned to the page grid.
      */}
      <div
        ref={strip}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:gap-6 sm:px-8"
        style={{ scrollbarWidth: "thin" }}
      >
        {site.archive.map((p, i) => (
          <div
            key={p.src}
            className="shrink-0 snap-start"
            // One shared height, natural width: the filmstrip look. Computed
            // from the frame's own aspect ratio so nothing is cropped.
            style={{ width: `calc(var(--frame-h) * ${p.width / p.height})` }}
          >
            <Photo
              src={p.src}
              alt={p.alt}
              width={p.width}
              height={p.height}
              caption={p.caption}
              index={String(i + 1).padStart(2, "0")}
              sizes="(max-width: 640px) 70vw, 520px"
              boxClassName="h-[var(--frame-h)]"
            />
          </div>
        ))}
      </div>

      {/* Scroll affordance: a hairline track with a thumb showing position.
          Only rendered when the strip actually overflows. */}
      {canScroll && (
        <div className="mx-auto mt-6 flex w-full max-w-[1600px] items-center gap-4 px-5 sm:px-8">
          <span className="label shrink-0">Drag</span>
          <span className="relative h-px flex-1 bg-bone/15">
            <span
              className="absolute inset-y-0 w-16 bg-signal transition-none"
              style={{
                left: `calc(${progress * 100}% - ${progress * 4}rem)`,
              }}
            />
          </span>
          <span className="label shrink-0 tabular-nums">
            {String(site.archive.length).padStart(2, "0")} frames
          </span>
        </div>
      )}
    </section>
  );
}
