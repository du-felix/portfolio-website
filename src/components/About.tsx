"use client";

import { site } from "@/content/site";
import { MaskWords, FadeUp } from "./Reveal";
import { SectionHead } from "./Projects";

export function About() {
  return (
    <section
      id="about"
      className="relative z-20 mx-auto w-full max-w-[1600px] scroll-mt-14 px-5 py-24 sm:px-8 sm:py-36"
    >
      <SectionHead index="02" title="About" aside="Zürich, Switzerland" />

      <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Statement. Set large and mask-revealed word by word — this is the
            one place on the page where the prose gets display treatment. */}
        <div className="lg:col-span-7">
          <h3 className="text-2xl leading-[1.15] tracking-[-.02em] sm:text-4xl lg:text-[2.9rem]">
            <MaskWords text={site.about.heading} stagger={0.04} />
          </h3>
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

          {/* Education block, given its own frame because ETH is the single
              strongest credential on the page. */}
          <FadeUp delay={0.3}>
            <div className="mt-12 border-l border-signal/60 pl-5">
              <p className="label">Education</p>
              <p className="mt-2 text-lg tracking-[-.01em]">
                {site.education.degree}
              </p>
              <p className="mt-0.5 text-lg text-bone/80">
                <span className="font-serif italic">
                  {site.education.school}
                </span>
              </p>
              <p className="mt-2 font-mono text-[10px] uppercase tracking-[.16em] text-dim tabular-nums">
                {site.education.period} — {site.education.note}
              </p>
            </div>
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
