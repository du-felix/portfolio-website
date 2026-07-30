"use client";

import { motion, useReducedMotion, useInView } from "motion/react";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * Shared easing. Every reveal on the site uses this curve so the motion reads
 * as one system — fast out of the gate, long settle.
 */
const EASE = [0.16, 1, 0.3, 1] as const;

/* ==========================================================================
   MASK REVEAL
   The workhorse. Text sits inside an overflow-hidden box and slides up from
   below its own baseline, so it appears to be uncovered rather than to move.

   IMPORTANT - why these observe the *wrapper* rather than the element they
   animate:

   IntersectionObserver clips an element's intersection rect by its ANCESTORS'
   overflow. The animated span starts at translateY(110%), which puts it fully
   outside its own overflow-hidden wrapper, so an observer on it reports it as
   never intersecting. `whileInView` on that span therefore deadlocks: the
   trigger cannot fire until the span moves, and the span cannot move until the
   trigger fires, so the text stays invisible permanently.

   Observing the wrapper avoids this, because an element's own overflow clips its
   descendants' intersection rects, not its own.
   ========================================================================== */

/** Shared trigger line, so every reveal on the page fires at the same point. */
const VIEWPORT = { once: true, margin: "-8% 0px" } as const;

export function MaskLine({
  children,
  delay = 0,
  duration = 1.05,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const wrapper = useRef<HTMLSpanElement>(null);
  const inView = useInView(wrapper, VIEWPORT);

  return (
    <span ref={wrapper} className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={reduce ? { opacity: 0 } : { y: "110%" }}
        animate={
          reduce ? { opacity: inView ? 1 : 0 } : { y: inView ? "0%" : "110%" }
        }
        transition={{ duration: reduce ? 0.3 : duration, delay, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Splits a string into words and mask-reveals each on a stagger. Words, not
 * characters - character stagger on long text looks like a screensaver, and it
 * breaks text selection.
 *
 * A single observer on the outer span drives every word rather than one per
 * word: fewer observers, and the stagger stays anchored to one trigger point so
 * the line reads left-to-right instead of words firing independently.
 */
export function MaskWords({
  text,
  delay = 0,
  stagger = 0.055,
  className = "",
}: {
  text: string;
  delay?: number;
  stagger?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const container = useRef<HTMLSpanElement>(null);
  const inView = useInView(container, VIEWPORT);
  const words = text.split(" ");

  return (
    <span ref={container} className={className}>
      {words.map((word, i) => (
        <Fragment key={i}>
          <span className="inline-block overflow-hidden align-bottom">
            <motion.span
              className="inline-block will-change-transform"
              initial={reduce ? { opacity: 0 } : { y: "110%" }}
              animate={
                reduce
                  ? { opacity: inView ? 1 : 0 }
                  : { y: inView ? "0%" : "110%" }
              }
              transition={{
                duration: reduce ? 0.3 : 1,
                delay: delay + i * stagger,
                ease: EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
          {/*
            The inter-word space must live *outside* the inline-block. Inside it,
            trailing whitespace is trimmed by inline layout and every word runs
            together; between two inline-level boxes it survives as a real space
            and still allows the line to wrap.
          */}
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}

/* ==========================================================================
   FADE UP
   For blocks that shouldn't be masked (paragraphs, cards, images).
   ========================================================================== */
export function FadeUp({
  children,
  delay = 0,
  y = 26,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: reduce ? 0.3 : 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ==========================================================================
   HAIRLINE
   A rule that draws itself in from the left. Used to separate every section —
   the repeated gesture that ties the page together.
   ========================================================================== */
export function DrawLine({
  className = "",
  delay = 0,
}: {
  className?: string;
  delay?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={`h-px w-full origin-left bg-bone/15 ${className}`}
      initial={{ scaleX: reduce ? 1 : 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, margin: "-5% 0px" }}
      transition={{ duration: reduce ? 0.2 : 1.4, delay, ease: EASE }}
    />
  );
}

/* ==========================================================================
   SCRAMBLE
   Characters cycle through random glyphs before settling on the real string.
   Two rules make this safe rather than gimmicky:
     - The real text is what's server-rendered and what stays in the DOM for
       screen readers and crawlers; scrambling only starts after mount.
     - It runs once, on enter, and never on a loop.
   ========================================================================== */
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\<>[]{}=+*#%";

export function Scramble({
  text,
  className = "",
  delay = 0,
  speed = 34,
}: {
  text: string;
  className?: string;
  delay?: number;
  /** ms per frame. */
  speed?: number;
}) {
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (reduce) return;
    const el = ref.current;
    if (!el) return;

    const run = () => {
      if (started.current) return;
      started.current = true;

      let frame = 0;
      const total = text.length * 2.6;
      const id = window.setInterval(() => {
        frame++;
        const revealed = Math.floor((frame / total) * text.length);
        setDisplay(
          text
            .split("")
            .map((ch, i) => {
              if (i < revealed || ch === " ") return ch;
              return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
            })
            .join(""),
        );
        if (frame >= total) {
          window.clearInterval(id);
          setDisplay(text);
        }
      }, speed);
    };

    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && window.setTimeout(run, delay * 1000),
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [text, delay, speed, reduce]);

  return (
    <span ref={ref} className={className}>
      {/* The stable string for assistive tech; the animated one is decorative. */}
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
