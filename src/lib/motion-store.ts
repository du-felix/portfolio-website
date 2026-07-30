/**
 * A tiny imperative store for continuous input (scroll position, pointer).
 *
 * Why not state? These values change every frame. Putting them in React state
 * would re-render the tree 60+ times a second. The 3D scene and the parallax
 * layers read this object directly inside their animation frames, so React
 * never hears about it.
 */
export const tracker = {
  /** Scroll progress through the whole document, 0 → 1. */
  scroll: 0,
  /**
   * Scroll progress through the *first viewport*, 0 → 1.
   *
   * Everything hero-scene-related keys off this rather than `scroll`, because
   * `scroll` is a fraction of total document height — so adding content further
   * down the page silently slows the hero's exit animation and leaves the 3D
   * lingering behind the text. This stays correct at any page length.
   */
  hero: 0,
  /** Raw scroll offset in px. */
  scrollY: 0,
  /** Pointer in normalised device coords, -1 → 1 on both axes. */
  pointer: { x: 0, y: 0 },
  /** Pointer, but eased — use this for anything visible to avoid jitter. */
  smoothPointer: { x: 0, y: 0 },
  /** True once the intro animation has finished. */
  ready: false,
};

/** Frame-rate-independent exponential smoothing. */
export function damp(current: number, target: number, lambda: number, dt: number) {
  return current + (target - current) * (1 - Math.exp(-lambda * dt));
}

export const clamp = (v: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, v));

/** Maps `v` from range [a,b] onto [0,1], clamped. */
export const progress = (v: number, a: number, b: number) =>
  clamp((v - a) / (b - a));
