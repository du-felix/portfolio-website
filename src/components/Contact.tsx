"use client";

import { site } from "@/content/site";
import { MaskLine, FadeUp, DrawLine } from "./Reveal";

/**
 * Closing section + footer.
 *
 * The email is set at display size and *is* the call to action — no form, no
 * "get in touch" button that opens a modal. One address, one click.
 */
export function Contact() {
  const year = 2026; // Static so the export stays deterministic.

  return (
    <footer
      id="contact"
      className="relative z-20 scroll-mt-14 border-t border-bone/10"
    >
      {/* Faint grid behind the closing block only — it reads as the page
          bottoming out onto its own blueprint. */}
      <div className="grid-bg relative">
        <div className="vignette absolute inset-0" />

        <div className="relative mx-auto w-full max-w-[1600px] px-5 py-24 sm:px-8 sm:py-36">
          <p className="label mb-8">
            <span className="pulse-dot mr-2 inline-block h-1.5 w-1.5 rounded-full bg-signal align-middle" />
            Available for 2026
          </p>

          <h2 className="display-lg max-w-4xl">
            <MaskLine>Let&rsquo;s build</MaskLine>
            <MaskLine delay={0.1}>
              <span className="font-serif text-[0.92em] italic normal-case tracking-[-.02em]">
                something
              </span>{" "}
              good.
            </MaskLine>
          </h2>

          <FadeUp delay={0.2}>
            <p className="mt-8 max-w-xl text-base leading-relaxed text-bone/70 sm:text-lg">
              {site.contactSection.body}
            </p>
          </FadeUp>

          {/* The address, at scale. Fills with the signal colour on hover. */}
          <FadeUp delay={0.3}>
            <a
              href={`mailto:${site.contact.email}`}
              data-cursor="write"
              className="group mt-14 inline-block sm:mt-20"
            >
              <span className="display-md block break-all normal-case tracking-[-.02em] transition-colors duration-700 group-hover:text-signal"
                style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
              >
                {site.contact.email}
              </span>
              <span className="mt-2 block h-px w-full origin-left scale-x-0 bg-signal transition-transform duration-[900ms] group-hover:scale-x-100"
                style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
              />
            </a>
          </FadeUp>

          {/* ------------------------------------------------------ footer */}
          <DrawLine className="mt-24 sm:mt-36" />

          <div className="flex flex-col gap-10 pt-8 sm:flex-row sm:items-start sm:justify-between">
            <div>
              {/*
                A last plain-text statement of who this is. It closes the page
                for a reader and, not incidentally, gives a crawler one more
                unambiguous association between the name, the school, and the
                company.
              */}
              <p className="max-w-sm text-sm leading-relaxed text-bone/60">
                <span className="text-bone">Felix Du</span> — Computer Science
                student at ETH Zürich and co-founder of {site.company.name},
                based in {site.contact.location}.
              </p>
              <p className="label mt-6">
                © {year} Felix Du. Built from scratch.
              </p>
            </div>

            <nav aria-label="Profiles" className="flex flex-col gap-3 sm:items-end">
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                  rel="noopener noreferrer me"
                  data-cursor="open"
                  className="link-wipe font-mono text-[11px] uppercase tracking-[.18em] text-dim transition-colors duration-300 hover:text-bone"
                >
                  {s.label} ↗
                </a>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  );
}
