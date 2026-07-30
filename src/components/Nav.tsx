"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { site } from "@/content/site";
import { scrollToId } from "@/lib/hooks";

const LINKS = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "awards", label: "Awards" },
  { id: "contact", label: "Contact" },
];

/** Live Zürich clock. A small signal that the page is a running instrument. */
function Clock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Europe/Zurich",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  // Renders nothing on the server: a server-rendered time would be wrong by
  // the time it reached the browser and would trip a hydration mismatch.
  if (!time) return <span className="w-[8.5ch]" />;

  return (
    <span className="tabular-nums">
      {time} <span className="text-dim/60">CET</span>
    </span>
  );
}

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock the page behind the mobile menu.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <>
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 1, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className="border-b transition-colors duration-500"
          style={{
            borderColor: scrolled
              ? "rgba(237,238,240,.10)"
              : "rgba(237,238,240,0)",
            backgroundColor: scrolled ? "rgba(7,8,10,.72)" : "transparent",
            backdropFilter: scrolled ? "blur(14px)" : "none",
          }}
        >
          <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8">
            {/* Identity block */}
            <button
              onClick={() => scrollToId("top")}
              data-cursor="top"
              className="group flex items-baseline gap-2.5 text-left"
            >
              <span className="font-mono text-[11px] font-medium uppercase tracking-[.2em]">
                Felix&nbsp;Du
              </span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[.16em] text-dim sm:inline">
                / CS @ ETH Zürich
              </span>
            </button>

            {/* Desktop links */}
            <nav className="hidden items-center gap-8 md:flex">
              {LINKS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => go(l.id)}
                  className="link-wipe font-mono text-[10px] uppercase tracking-[.2em] text-dim transition-colors duration-300 hover:text-bone"
                >
                  {l.label}
                </button>
              ))}
            </nav>

            <div className="flex items-center gap-5">
              <span className="hidden font-mono text-[10px] uppercase tracking-[.16em] text-dim lg:flex lg:items-center lg:gap-2">
                <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-signal" />
                <Clock />
              </span>

              {/* Mobile trigger */}
              <button
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="relative z-50 flex h-8 w-8 flex-col items-end justify-center gap-[5px] md:hidden"
              >
                <span
                  className="block h-px bg-bone transition-all duration-500"
                  style={{
                    width: open ? 18 : 20,
                    transform: open ? "rotate(45deg) translateY(3px)" : "none",
                  }}
                />
                <span
                  className="block h-px bg-bone transition-all duration-500"
                  style={{
                    width: open ? 18 : 13,
                    transform: open ? "rotate(-45deg) translateY(-3px)" : "none",
                  }}
                />
              </button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-40 bg-void md:hidden"
        style={{
          clipPath: open ? "inset(0 0 0% 0)" : "inset(0 0 100% 0)",
          transition: "clip-path .8s cubic-bezier(.16,1,.3,1)",
          pointerEvents: open ? "auto" : "none",
        }}
      >
        <div className="grid-bg flex h-full flex-col justify-center gap-1 px-6">
          {LINKS.map((l, i) => (
            <button
              key={l.id}
              onClick={() => go(l.id)}
              className="group flex items-baseline gap-4 border-b border-bone/10 py-5 text-left"
              style={{
                transform: open ? "translateY(0)" : "translateY(24px)",
                opacity: open ? 1 : 0,
                transition: `all .7s cubic-bezier(.16,1,.3,1) ${0.15 + i * 0.07}s`,
              }}
            >
              <span className="font-mono text-[10px] text-signal">
                0{i + 1}
              </span>
              <span className="display-md">{l.label}</span>
            </button>
          ))}
          <p className="mt-10 font-mono text-[10px] uppercase tracking-[.18em] text-dim">
            {site.contact.location}
          </p>
        </div>
      </div>
    </>
  );
}
