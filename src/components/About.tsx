"use client";

import { site } from "@/content/site";
import { MaskWords, FadeUp, DrawLine } from "./Reveal";
import { SectionHead } from "./Projects";
import { Photo } from "./Photo";

export function About() {
  return (
    <section
      id="about"
      className="relative z-20 mx-auto w-full max-w-[1600px] scroll-mt-14 px-5 py-24 sm:px-8 sm:py-36"
    >
      <SectionHead index="02" title="About" aside="Zürich, Switzerland" />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Statement. Set large and mask-revealed word by word — the one place
            on the page where prose gets display treatment. */}
        <div className="lg:col-span-7">
          <h3 className="text-2xl leading-[1.15] tracking-[-.02em] sm:text-4xl lg:text-[2.9rem]">
            <MaskWords text={site.about.heading} stagger={0.04} />
          </h3>

          {/*
            The one portrait on the site, and the first photograph a visitor
            meets. It sits under the statement rather than beside the prose so
            the claim and the face read as one unit — and because the left
            column is otherwise dead space below the heading on desktop.
          */}
          <FadeUp delay={0.15}>
            <Photo
              src={site.photos.portrait.src}
              alt={site.photos.portrait.alt}
              width={site.photos.portrait.width}
              height={site.photos.portrait.height}
              caption={site.photos.portrait.caption}
              index="01"
              sizes="(max-width: 1024px) 100vw, 420px"
              className="mt-12 max-w-[420px]"
            />
          </FadeUp>
        </div>

        {/* Body copy. Substantive text matters here: it's what tells a search
            engine what this page is actually about. */}
        <div className="lg:col-span-5 lg:pt-2">
          <div className="space-y-5 text-[15px] leading-relaxed text-bone/70 sm:text-base">
            {site.about.body.map((p, i) => (
              <FadeUp key={i} delay={i * 0.12}>
                <p>{p}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------------------ CREDENTIALS
          Education and the fellowship, in a ruled two-column block. ETH and the
          Studienstiftung are the strongest credentials on the page, so they get
          their own frame rather than being buried in the prose. */}
      <div className="mt-24 grid gap-12 sm:mt-32 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-7">
          <p className="label mb-6">Education</p>
          <DrawLine className="mb-2" />
          {/* A plain div stack rather than ol/li: FadeUp renders a div, and a div
              is not valid content for an ol. The entries aren't semantically
              ordered anyway — they're two dated facts. */}
          <div>
            {site.education.map((e, i) => (
              <FadeUp
                key={e.school}
                delay={i * 0.1}
                className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 border-b border-bone/10 py-6"
              >
                <span className="min-w-0">
                  <span className="block text-lg tracking-[-.01em]">
                    {e.degree}
                  </span>
                  <span className="mt-0.5 block text-lg text-bone/80">
                    <span className="font-serif italic">{e.school}</span>
                  </span>
                  <span className="mt-2 block font-mono text-[10px] uppercase tracking-[.16em] text-dim">
                    {e.note}
                  </span>
                </span>
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-signal">
                  {e.period}
                </span>
              </FadeUp>
            ))}
          </div>

          {/* The fellowship. Deliberately set apart from the awards ledger —
              it's a standing thing, not a one-off result. */}
          <FadeUp delay={0.2}>
            <div className="mt-10 border-l border-signal/60 pl-5">
              <p className="label">Fellowship</p>
              <p className="mt-2 text-lg tracking-[-.01em]">
                {site.fellowship.name}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-dim">
                {site.fellowship.note}
              </p>
            </div>
          </FadeUp>
        </div>

        {/* ------------------------------------------------------------- STACK */}
        <div className="lg:col-span-5">
          <p className="label mb-6">Stack</p>
          <DrawLine className="mb-2" />
          <dl>
            {site.stack.map(([group, items], i) => (
              <FadeUp
                key={group}
                delay={i * 0.08}
                className="border-b border-bone/10 py-5"
              >
                <dt className="font-mono text-[10px] uppercase tracking-[.18em] text-dim">
                  {group}
                </dt>
                <dd className="mt-2.5 flex flex-wrap gap-x-2 gap-y-2">
                  {items.map((item) => (
                    <span
                      key={item}
                      className="border border-bone/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[.12em] text-bone/75"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </FadeUp>
            ))}
          </dl>

          <FadeUp delay={0.3}>
            <p className="label mt-10 mb-6">Languages</p>
            <DrawLine className="mb-2" />
            <dl>
              {site.languages.map(([lang, level]) => (
                <div
                  key={lang}
                  className="flex items-baseline justify-between gap-4 border-b border-bone/10 py-3.5"
                >
                  <dt className="text-sm text-bone/85">{lang}</dt>
                  <dd className="font-mono text-[10px] uppercase tracking-[.14em] text-dim">
                    {level}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeUp>
        </div>
      </div>

      {/* Counters. Big numerals against tiny labels — the type contrast the
          whole site is built on, used one last time. */}
      <dl className="mt-24 grid grid-cols-1 gap-px border-t border-bone/10 sm:mt-32 sm:grid-cols-3">
        {site.about.stats.map(([value, label], i) => (
          <FadeUp
            key={label}
            delay={i * 0.1}
            className="border-b border-bone/10 py-8 sm:border-b-0 sm:py-10"
          >
            {/* `dl > div` may only contain dt/dd, so the visible caption lives
                inside the dd and the dt carries it for assistive tech. */}
            <dt className="sr-only">{label}</dt>
            <dd>
              <span className="display-lg block leading-none">{value}</span>
              <span aria-hidden="true" className="label mt-4 block">
                {label}
              </span>
            </dd>
          </FadeUp>
        ))}
      </dl>
    </section>
  );
}
