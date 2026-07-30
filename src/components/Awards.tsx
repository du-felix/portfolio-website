"use client";

import { motion, useReducedMotion } from "motion/react";
import { site } from "@/content/site";
import { SectionHead } from "./Projects";

const EASE = [0.16, 1, 0.3, 1] as const;

/**
 * Award ledger.
 *
 * Deliberately the plainest section on the site: a ruled table with a year, a
 * title, and a place. After the ticker has shouted the same facts at display
 * size, the credible move is to state them once, quietly, in a format that
 * looks like a record rather than a brag. Each row wipes in from the left as it
 * enters, so it reads as being *entered into a log*.
 */
export function Awards() {
  const reduce = useReducedMotion();

  return (
    <section
      id="awards"
      className="relative z-20 mx-auto w-full max-w-[1600px] scroll-mt-14 px-5 py-24 sm:px-8 sm:py-36"
    >
      <SectionHead
        index="03"
        title="Recognition"
        aside="Competitions, distinctions, and the company I co-founded."
      />

      <ol className="border-t border-bone/10">
        {site.awards.map((a, i) => (
          <motion.li
            key={`${a.event}-${a.title}`}
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: reduce ? 0.3 : 0.9, delay: i * 0.08, ease: EASE }}
            className="group relative flex flex-wrap items-baseline gap-x-6 gap-y-2 border-b border-bone/10 py-7 sm:flex-nowrap sm:gap-x-10 sm:py-9"
          >
            {/* Left rule that grows on hover — the row's only movement. */}
            <span
              aria-hidden="true"
              className="absolute -left-3 top-1/2 h-px w-0 -translate-y-1/2 bg-signal transition-[width] duration-700 group-hover:w-2 sm:-left-6 sm:group-hover:w-4"
              style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
            />

            <span className="w-14 shrink-0 font-mono text-[11px] tracking-[.14em] text-signal tabular-nums">
              {a.year}
            </span>

            <span className="min-w-0 flex-1 basis-full sm:basis-auto">
              <span className="display-md block">{a.title}</span>
            </span>

            <span className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
              <span className="text-base text-bone/85 sm:text-lg">
                {a.event}
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[.16em] text-dim">
                {a.note}
              </span>
            </span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}
