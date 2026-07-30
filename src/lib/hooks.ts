"use client";

import { useEffect, useRef, useState } from "react";
import { tracker, damp } from "./motion-store";

/** Matches a media query reactively. SSR-safe (returns `false` on the server). */
export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);

  return matches;
}

export const useReducedMotion = () =>
  useMediaQuery("(prefers-reduced-motion: reduce)");

export const useIsTouch = () => useMediaQuery("(hover: none)");

export const useIsMobile = () => useMediaQuery("(max-width: 768px)");

/**
 * Installs the global scroll + pointer listeners that feed `tracker`.
 * Mount exactly once, near the root.
 */
export function useTracker() {
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      tracker.scrollY = window.scrollY;
      tracker.scroll = max > 0 ? window.scrollY / max : 0;
      // Hero exit runs over the first 0.85 of a viewport, independent of how
      // long the rest of the page is.
      tracker.hero = Math.min(
        1,
        window.scrollY / (window.innerHeight * 0.85 || 1),
      );
    };

    const onPointer = (e: PointerEvent) => {
      tracker.pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      tracker.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    // Ease the pointer on its own loop so every consumer shares one smoothed
    // value instead of each doing its own lerp.
    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      tracker.smoothPointer.x = damp(
        tracker.smoothPointer.x,
        tracker.pointer.x,
        4,
        dt,
      );
      tracker.smoothPointer.y = damp(
        tracker.smoothPointer.y,
        tracker.pointer.y,
        4,
        dt,
      );
      raf = requestAnimationFrame(loop);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointer, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
      cancelAnimationFrame(raf);
    };
  }, []);
}

/**
 * Reports whether the element is on screen. Used to gate expensive work and to
 * trigger reveal animations without pulling in a scroll library.
 */
export function useInView<T extends HTMLElement>(
  options: IntersectionObserverInit = { threshold: 0.15 },
) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      // Latch on: reveal animations should never play backwards.
      if (entry.isIntersecting) setInView(true);
    }, options);
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return { ref, inView };
}

/** Smooth-scrolls to an element id, respecting reduced-motion preferences. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}
