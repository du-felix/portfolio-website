"use client";

import { useEffect, useRef } from "react";
import { useTracker } from "@/lib/hooks";
import { Cursor } from "./Cursor";

/**
 * The persistent client-side furniture: global input tracking, the custom
 * cursor, and the scroll progress rule.
 *
 * Deliberately *not* a preloader. A full-screen intro curtain would cover the
 * hero for a second or more, which would make the overlay the Largest
 * Contentful Paint element and delay the moment the visitor can read anything —
 * both bad for Core Web Vitals, and this build is trying to rank. The staggered
 * mask reveals in the hero already do the work an intro screen would.
 */

/** Hairline progress rule pinned to the top edge of the viewport. */
function Progress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const el = bar.current;
      if (el) {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? window.scrollY / max : 0;
        // scaleX rather than width: transforms don't trigger layout.
        el.style.transform = `scaleX(${p})`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-px bg-transparent"
    >
      <div
        ref={bar}
        className="h-full w-full origin-left bg-signal"
        style={{ transform: "scaleX(0)" }}
      />
    </div>
  );
}

export function Chrome() {
  useTracker();
  return (
    <>
      <Progress />
      <Cursor />
    </>
  );
}
