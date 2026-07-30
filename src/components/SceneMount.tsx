"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { tracker } from "@/lib/motion-store";

/**
 * Three.js is ~150kB gzipped. Loading it eagerly would make it the largest
 * blocking asset on the page and push out LCP — which is a ranking factor, and
 * the whole point of this build is to rank. So:
 *
 *   1. `ssr: false` keeps it out of the server HTML entirely. Crawlers get the
 *      full text content with zero JS.
 *   2. The import is deferred to browser idle, so the hero text paints first
 *      and the visuals arrive a beat later.
 *   3. Rendering pauses once the hero scrolls away.
 *
 * The site is fully legible and navigable if this never loads at all.
 */
const Scene = dynamic(() => import("./three/Scene"), { ssr: false });

export function SceneMount() {
  const [mounted, setMounted] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  // Defer to idle (with a hard 1.2s fallback for browsers without rIC).
  useEffect(() => {
    let cancelled = false;
    const start = () => !cancelled && setMounted(true);

    type WithIdle = typeof window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
    };
    const w = window as WithIdle;

    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(start, { timeout: 1200 });
    } else {
      const t = setTimeout(start, 600);
      return () => {
        cancelled = true;
        clearTimeout(t);
      };
    }
    return () => {
      cancelled = true;
    };
  }, []);

  // Fade the canvas out as the visitor scrolls into the written content. Driven
  // by rAF against the tracker rather than React state — no re-renders.
  useEffect(() => {
    if (!mounted) return;
    let raf = 0;
    const tick = () => {
      const el = wrap.current;
      if (el) {
        // Full strength through the hero, easing to a faint ambience below it.
        const o = Math.max(0.06, 1 - tracker.scroll * 3.4);
        el.style.opacity = String(o);
        el.style.visibility = o <= 0.07 ? "hidden" : "visible";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mounted]);

  return (
    <div
      ref={wrap}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ opacity: 0, transition: "opacity 1.2s var(--ease-out-expo)" }}
    >
      {mounted && <Scene />}
    </div>
  );
}
