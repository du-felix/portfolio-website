"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/content/site";
import { MaskLine, DrawLine, FadeUp } from "./Reveal";
import { Sigil } from "./Sigil";
import { Photo } from "./Photo";

const EASE = [0.16, 1, 0.3, 1] as const;

/* ==========================================================================
   SECTION HEADING
   Reused by every section below, so the page has one consistent joint.
   ========================================================================== */
export function SectionHead({
  index,
  title,
  aside,
}: {
  index: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="mb-12 sm:mb-20">
      <DrawLine className="mb-6" />
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3">
        <h2 className="display-md flex items-baseline gap-4 sm:gap-6">
          <span className="font-mono text-[11px] font-normal tracking-[.2em] text-signal">
            {index}
          </span>
          <MaskLine>{title}</MaskLine>
        </h2>
        {aside && (
          <FadeUp>
            <p className="label max-w-xs sm:text-right">{aside}</p>
          </FadeUp>
        )}
      </div>
    </div>
  );
}

/* ==========================================================================
   PROJECT ROW
   ========================================================================== */
function Row({
  project,
  index,
  open,
  onToggle,
}: {
  project: (typeof site.projects)[number];
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  const num = String(index + 1).padStart(2, "0");
  const panelId = `project-panel-${project.id}`;

  return (
    <li className="group relative border-b border-bone/10">
      {/*
        Hover wash. Scales in from the left edge behind the content, which makes
        the row feel like it's being *selected* on a console rather than just
        changing colour.
      */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 origin-left scale-x-0 bg-gradient-to-r from-signal/[.09] via-signal/[.03] to-transparent transition-transform duration-[900ms] group-hover:scale-x-100"
        style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
      />

      <button
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        data-cursor={open ? "close" : "open"}
        className="relative flex w-full items-center gap-4 py-6 text-left sm:gap-8 sm:py-9"
      >
        {/* Index */}
        <span className="w-7 shrink-0 self-start pt-1 font-mono text-[10px] tracking-[.18em] text-dim transition-colors duration-500 group-hover:text-signal sm:w-10">
          {num}
        </span>

        {/* Title + blurb */}
        <span className="min-w-0 flex-1">
          <span className="display-md block truncate transition-transform duration-[900ms] group-hover:translate-x-2"
            style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
          >
            {project.title}
          </span>
          <span className="mt-1.5 block truncate text-sm text-dim sm:text-base">
            {project.blurb}
          </span>
        </span>

        {/* Role + year, desktop only — the mobile row keeps just the essentials. */}
        <span className="hidden shrink-0 flex-col items-end gap-1 md:flex">
          <span className="font-mono text-[10px] uppercase tracking-[.16em] text-bone/70">
            {project.role}
          </span>
          <span className="font-mono text-[10px] tracking-[.12em] text-dim tabular-nums">
            {project.year}
          </span>
        </span>

        {/* Expand indicator: a plus that becomes a minus. */}
        <span
          aria-hidden="true"
          className="relative ml-2 h-4 w-4 shrink-0 self-start sm:ml-4 sm:mt-1"
        >
          <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-bone/60 transition-colors duration-500 group-hover:bg-signal" />
          <span
            className="absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-bone/60 transition-all duration-[700ms] group-hover:bg-signal"
            style={{
              transform: `translateX(-50%) rotate(${open ? 90 : 0}deg) scaleY(${open ? 0 : 1})`,
              transitionTimingFunction: "cubic-bezier(.16,1,.3,1)",
            }}
          />
        </span>
      </button>

      {/* -------------------------------------------------------- expanded */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            key="panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: { duration: 0.7, ease: EASE },
              opacity: { duration: 0.4, ease: "linear" },
            }}
            className="relative overflow-hidden"
          >
            <div className="flex flex-col gap-8 pb-10 pl-11 pr-2 sm:flex-row sm:items-start sm:gap-16 sm:pb-14 sm:pl-[4.5rem]">
              <div className="max-w-2xl flex-1">
                <p className="text-base leading-relaxed text-bone/80 sm:text-lg">
                  {project.detail}
                </p>

                {project.stack.length > 0 && (
                  <ul className="mt-7 flex flex-wrap gap-2">
                    {project.stack.map((s) => (
                      <li
                        key={s}
                        className="border border-bone/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[.14em] text-dim"
                      >
                        {s}
                      </li>
                    ))}
                  </ul>
                )}

                {project.links.length > 0 && (
                  <ul className="mt-7 flex flex-wrap gap-x-7 gap-y-2">
                    {project.links.map((l) => (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          data-cursor="visit"
                          className="link-wipe font-mono text-[11px] uppercase tracking-[.16em] text-signal"
                        >
                          {l.label} ↗
                        </a>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Role and year live in the row on desktop, so restate them
                    here for the mobile layout that hides them. */}
                <dl className="mt-8 flex gap-10 md:hidden">
                  <div>
                    <dt className="label">Role</dt>
                    <dd className="mt-1 font-mono text-[11px] text-bone/80">
                      {project.role}
                    </dd>
                  </div>
                  <div>
                    <dt className="label">Year</dt>
                    <dd className="mt-1 font-mono text-[11px] tabular-nums text-bone/80">
                      {project.year}
                    </dd>
                  </div>
                </dl>
              </div>

              {/*
                A photograph where one exists, the generated glyph where it
                doesn't. Both occupy the same slot at the same width, so the
                expanded row keeps one shape regardless — the projects with
                evidence get evidence, and the rest don't get a placeholder.
              */}
              {project.photo ? (
                <Photo
                  src={project.photo.src}
                  alt={project.photo.alt}
                  width={project.photo.width}
                  height={project.photo.height}
                  caption={project.photo.caption}
                  sizes="(max-width: 1024px) 100vw, 340px"
                  className="w-full shrink-0 sm:w-[340px]"
                />
              ) : (
                <Sigil
                  id={project.id}
                  size={132}
                  className="hidden text-bone/70 lg:block"
                />
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

/* ==========================================================================
   SECTION
   ========================================================================== */
export function Projects() {
  // The first project opens by default: an accordion that starts fully closed
  // reads as an empty page, and Grondia is the thing worth leading with.
  const [openId, setOpenId] = useState<string | null>(site.projects[0].id);

  return (
    <section
      id="work"
      className="relative z-20 mx-auto w-full max-w-[1600px] scroll-mt-14 px-5 py-24 sm:px-8 sm:py-36"
    >
      <SectionHead
        index="01"
        title="Selected Work"
        aside="Companies, competition builds, and the things I make when nobody asked."
      />

      <ul>
        {site.projects.map((p, i) => (
          <Row
            key={p.id}
            project={p}
            index={i}
            open={openId === p.id}
            // Accordion, not independent toggles: one open row keeps the page
            // scannable and the layout stable.
            onToggle={() => setOpenId(openId === p.id ? null : p.id)}
          />
        ))}
      </ul>
    </section>
  );
}
