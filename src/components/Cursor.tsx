"use client";

import { useEffect, useRef, useState } from "react";
import { damp } from "@/lib/motion-store";

/**
 * Custom cursor: a crosshair reticle that lags the pointer slightly and locks
 * on to interactive elements.
 *
 * Chosen over the usual soft blurred circle because a reticle belongs to the
 * instrument language the rest of the page speaks. Behaviour:
 *   - The centre dot tracks the pointer exactly, so precision never suffers.
 *   - The ring lags and expands over anything interactive.
 *   - Elements can set `data-cursor="text"` to publish a label into the ring.
 *
 * Only mounts on devices with a real pointer, and never replaces the native
 * cursor until it's actually on screen.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const shown = useRef(false);

  useEffect(() => {
    // Bail entirely on touch devices — a lagging ring with no pointer is just
    // a stray element.
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.body.dataset.cursor = "on";

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const eased = { ...target };
    let raf = 0;
    let last = performance.now();

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      // Ref-guarded so the first move reveals the cursor without turning every
      // subsequent move into a setState call.
      if (!shown.current) {
        shown.current = true;
        setVisible(true);
      }

      // Walk up from the event target to find an element that declares cursor
      // behaviour, so labels work on nested markup.
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        "a, button, [data-cursor]",
      );
      if (el) {
        setActive(true);
        setLabel(el.dataset.cursor && el.dataset.cursor !== "on" ? el.dataset.cursor : "");
      } else {
        setActive(false);
        setLabel("");
      }
    };

    const onLeave = () => {
      shown.current = false;
      setVisible(false);
    };
    const onEnter = () => {
      shown.current = true;
      setVisible(true);
    };

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      // Lambda 14 gives roughly a 70ms trail: enough to feel alive, not enough
      // to feel broken.
      eased.x = damp(eased.x, target.x, 14, dt);
      eased.y = damp(eased.y, target.y, 14, dt);
      if (ring.current) {
        ring.current.style.transform = `translate3d(${eased.x}px, ${eased.y}px, 0) translate(-50%, -50%)`;
      }
      if (dot.current) {
        dot.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    raf = requestAnimationFrame(loop);

    return () => {
      delete document.body.dataset.cursor;
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[110] hidden md:block"
      style={{ opacity: visible ? 1 : 0, transition: "opacity .25s linear" }}
    >
      {/* Reticle */}
      <div
        ref={ring}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-[450ms]"
        style={{
          width: active ? (label ? 88 : 52) : 26,
          height: active ? (label ? 88 : 52) : 26,
          borderColor: active ? "#ff3b0f" : "rgba(237,238,240,.45)",
          backgroundColor: active ? "rgba(255,59,15,.09)" : "transparent",
          transitionTimingFunction: "cubic-bezier(.16,1,.3,1)",
        }}
      >
        {/* Crosshair ticks — only visible in the resting state. */}
        <span
          className="absolute h-px w-2 bg-bone/50 transition-opacity duration-300"
          style={{ left: -10, opacity: active ? 0 : 1 }}
        />
        <span
          className="absolute h-px w-2 bg-bone/50 transition-opacity duration-300"
          style={{ right: -10, opacity: active ? 0 : 1 }}
        />
        <span
          className="font-mono text-[9px] uppercase tracking-[.16em] text-signal transition-opacity duration-300"
          style={{ opacity: label ? 1 : 0 }}
        >
          {label}
        </span>
      </div>

      {/* Exact-position dot. Difference blending keeps it visible on both the
          near-black page and the signal-red fills. */}
      <div
        ref={dot}
        className="fixed left-0 top-0 h-[3px] w-[3px] rounded-full bg-bone mix-blend-difference"
      />
    </div>
  );
}
