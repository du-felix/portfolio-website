"use client";

import { useEffect, useRef, useState } from "react";

/**
 * The site's one image treatment.
 *
 * Photographs are the only thing on this page that isn't near-black, hairline
 * and mono — dropped in raw they'd read as a different website. So every photo
 * gets the same handling:
 *
 *   - Desaturated and slightly crushed by default, returning to full colour on
 *     hover. The page stays monochrome until you engage with it.
 *   - A hairline frame and a mono caption, so an image sits in the same grid
 *     language as the award ledger and the stack chips.
 *   - A numbered corner tick, which is what makes the set read as a contact
 *     sheet rather than a gallery.
 *
 * Plain <img> rather than next/image: the site is a static export with
 * `images.unoptimized`, so next/image would add weight and buy nothing. Width
 * and height are always passed so the browser reserves the box before the
 * bytes arrive — no layout shift, which is a Core Web Vitals input.
 */
export function Photo({
  src,
  alt,
  width,
  height,
  caption,
  index,
  className = "",
  boxClassName = "",
  priority = false,
  sizes,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  /** Two-digit frame number shown in the corner. */
  index?: string;
  className?: string;
  /**
   * Classes for the image *box* rather than the <img>. Sizing belongs here:
   * the img is `h-full w-full object-cover`, so a height set on it would be a
   * same-property collision with unpredictable ordering.
   */
  boxClassName?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  /**
   * Cache-hit guard, and not a theoretical one.
   *
   * The fade-in is driven by `onLoad`. But a cached image can finish decoding
   * before React attaches that handler, so the event never fires — and since
   * the element sits at `opacity: 0` until it does, the photo would be
   * permanently invisible. That's the common case on any repeat visit, which
   * is exactly when it would be hardest to notice in development.
   *
   * Checking `complete` once on mount closes the race.
   */
  useEffect(() => {
    if (imgRef.current?.complete) setLoaded(true);
  }, []);

  return (
    <figure className={`group/photo ${className}`}>
      <div
        className={`relative overflow-hidden border border-bone/10 bg-ink ${boxClassName}`}
      >
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setLoaded(true)}
          className="block h-full w-full object-cover transition-[filter,transform,opacity] duration-[1100ms] group-hover/photo:scale-[1.03] group-hover/photo:grayscale-0"
          style={{
            // Slight desaturation + contrast, not full greyscale: these are
            // stage photos with a lot of blue light, and killing colour
            // entirely flattens them into mud.
            filter: "grayscale(0.72) contrast(1.06) brightness(0.92)",
            opacity: loaded ? 1 : 0,
            transitionTimingFunction: "cubic-bezier(.16,1,.3,1)",
          }}
        />

        {/* Frame number, top-left, over a small scrim so it survives a bright
            photo underneath. */}
        {index && (
          <span
            aria-hidden="true"
            className="absolute left-0 top-0 bg-void/80 px-2 py-1 font-mono text-[9px] tracking-[.18em] text-signal backdrop-blur-sm"
          >
            {index}
          </span>
        )}

        {/* Corner ticks, drawn on hover — the viewfinder motif from the hero,
            reused so the photos belong to the same system. */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2 top-2 h-3 w-3 border-r border-t border-signal opacity-0 transition-opacity duration-500 group-hover/photo:opacity-100"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-signal opacity-0 transition-opacity duration-500 group-hover/photo:opacity-100"
        />
      </div>

      {caption && (
        <figcaption className="mt-2.5 font-mono text-[10px] uppercase leading-relaxed tracking-[.14em] text-dim">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
