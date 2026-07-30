"use client";

import type { CSSProperties } from "react";
import { site } from "@/content/site";
import { Scramble } from "./Reveal";
import { scrollToId } from "@/lib/hooks";

/**
 * Hero.
 *
 * Every entrance animation here is CSS, not JS — see the note above `.rise` in
 * globals.css. In short: this is the above-the-fold content and the H1 is the
 * LCP element, so none of it may wait for hydration to become visible.
 *
 * `--d` sets each element's animation delay, which is how the stagger is built.
 */

/** Shorthand for the `--d` custom property that drives the stagger. */
const d = (seconds: number) => ({ ["--d" as string]: `${seconds}s` }) as CSSProperties;

/**
 * Viewfinder brackets in the four corners.
 * Cheap, and they do a lot of work: they frame the 3D field as something being
 * *observed* rather than just a background, which is what sells the instrument
 * concept.
 */
function Brackets() {
  const corners = [
    "left-5 top-20 border-l border-t sm:left-8",
    "right-5 top-20 border-r border-t sm:right-8",
    "bottom-5 left-5 border-b border-l sm:bottom-8 sm:left-8",
    "bottom-5 right-5 border-b border-r sm:bottom-8 sm:right-8",
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
      {corners.map((c, i) => (
        <span
          key={i}
          className={`fade-scale absolute h-6 w-6 border-signal/70 ${c}`}
          style={d(1.05 + i * 0.08)}
        />
      ))}
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden px-5 pb-8 pt-20 sm:px-8 sm:pb-10"
    >
      <Brackets />

      {/*
        Directional scrim, sitting between the canvas (z-0) and the text (z-20).
        The point cloud is busiest exactly where the meta readout sits, and small
        mono type at 10px loses against it. Rather than dimming the whole scene —
        which would waste the one visual that makes this page distinctive — this
        fades the background out across the left-to-centre band where the type
        lives, and leaves the right side, where the armillary is, fully exposed.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[15]"
        style={{
          background:
            "linear-gradient(96deg, rgba(7,8,10,.94) 0%, rgba(7,8,10,.86) 26%, rgba(7,8,10,.42) 52%, rgba(7,8,10,.06) 72%, rgba(7,8,10,0) 88%)",
        }}
      />
      {/* Second, vertical pass so the bottom row of labels stays readable.
          Taller on phones, where the horizontal gradient above does little on a
          375px-wide viewport and the type stacks over the scene instead of
          sitting beside it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-64 sm:h-40"
        style={{
          background:
            "linear-gradient(to top, rgba(7,8,10,.88) 0%, rgba(7,8,10,.55) 45%, rgba(7,8,10,0) 100%)",
        }}
      />

      {/* ---------------------------------------------------------------- TOP */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1600px] items-start justify-between gap-6">
        <p className="fade-rise label whitespace-nowrap" style={d(1.15)}>
          Portfolio <span className="text-signal">/</span> 2026
        </p>
        <p
          className="fade-rise label text-right tabular-nums"
          style={d(1.25)}
        >
          {/* The coordinates are a flourish, and at 375px they wrap and collide
              with the corner bracket. Phones get the place name only. */}
          <span className="hidden whitespace-nowrap sm:inline">
            47.3769° N <span className="text-signal">/</span> 8.5417° E
          </span>
          {/* Abbreviated on phones so the right-aligned text clears the corner
              bracket sitting at the same height. */}
          <span className="block whitespace-nowrap text-dim/60 sm:mt-1">
            <span className="sm:hidden">Zürich, CH</span>
            <span className="hidden sm:inline">Zürich, Switzerland</span>
          </span>
        </p>
      </div>

      {/* ------------------------------------------------------------- CENTRE */}
      <div className="relative z-20 mx-auto w-full max-w-[1600px]">
        <div className="flex flex-wrap items-end gap-x-10 gap-y-6 sm:flex-nowrap">
          {/*
            The H1 holds the name and nothing else — no nested blocks, no
            decorative text. Uppercasing happens in CSS, so the string a crawler
            reads is exactly "Felix Du", the query we're trying to win, while
            the render is the full-bleed display treatment.
          */}
          <h1 className="display-xl select-none">
            <span className="rise">
              <span style={d(0.1)}>Felix</span>
            </span>
            <span className="rise">
              <span style={d(0.24)}>
                {/*
                  "Du" is drawn as an outline against the solid "Felix". The
                  graphic contrast is the hero's signature, and it fills in on
                  hover so the name rewards the first thing anyone does with a
                  cursor.
                */}
                <span
                  data-cursor="hello"
                  className="inline-block text-transparent transition-all duration-700 hover:text-bone"
                  style={{
                    WebkitTextStroke: "1.5px var(--color-bone)",
                    transitionTimingFunction: "cubic-bezier(.16,1,.3,1)",
                  }}
                >
                  Du
                </span>
              </span>
            </span>
          </h1>

          {/* ------------------------------------------------ meta readout */}
          <dl
            className="fade-rise mb-2 grid w-full max-w-xs shrink-0 grid-cols-1 gap-px sm:mb-4 sm:w-auto sm:min-w-[250px]"
            style={d(1.1)}
          >
            {site.hero.meta.map(([k, v]) => (
              <div
                key={k}
                className="flex items-baseline justify-between gap-4 border-b border-bone/10 pb-1.5"
              >
                <dt className="font-mono text-[9px] uppercase tracking-[.18em] text-dim">
                  {k}
                </dt>
                <dd className="font-mono text-[10px] tracking-[.04em] text-bone/85">
                  {v}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* The one warm note in the type system: a serif italic against all
            that grotesk. */}
        <p
          className="fade-rise mt-6 max-w-2xl text-lg leading-snug text-bone/70 sm:mt-8 sm:text-2xl"
          style={d(0.85)}
        >
          <span className="font-serif italic text-bone">Computer Science</span>{" "}
          at ETH Zürich. Co-founder of{" "}
          <span className="font-serif italic text-bone">
            {site.company.name}
          </span>
          , {site.company.what}. I build software that ships and wins.
        </p>
      </div>

      {/* ------------------------------------------------------------- BOTTOM */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1600px] items-end justify-between gap-6">
        <div
          className="fade-rise label max-w-[16rem] leading-relaxed"
          style={d(1.35)}
        >
          <Scramble text="CURRENTLY BUILDING" delay={1.6} />
          <span className="mt-1 block text-bone/80">
            {site.company.name} — Zürich
          </span>
        </div>

        {/* Scroll affordance: a line that runs down its own track. */}
        <button
          onClick={() => scrollToId("work")}
          data-cursor="scroll"
          className="fade-rise group flex flex-col items-center gap-3"
          style={d(1.45)}
          aria-label="Scroll to work"
        >
          <span className="font-mono text-[9px] uppercase tracking-[.24em] text-dim transition-colors group-hover:text-bone">
            Scroll
          </span>
          <span className="relative h-14 w-px overflow-hidden bg-bone/15">
            <span className="scroll-runner absolute inset-x-0 top-0 h-1/2 bg-signal" />
          </span>
        </button>
      </div>
    </section>
  );
}
