/**
 * Reusable animation variants for the motion library.
 *
 * These are plain configuration objects — the consuming component must be a
 * client component ("use client") and import motion from "motion/react".
 * The variants are kept here so animation timing stays consistent across
 * the app.
 */

import type { Variants } from "motion/react";

/** Fade-in + slide-up entrance for a single element. */
export const fadeUp: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

/** Container that staggers its children's entrance. */
export const staggerContainer: Variants = {
  initial: { opacity: 0 },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0.06, delayChildren: 0.04 },
  },
};

/** Individual item inside a staggerContainer — matches fadeUp. */
export const staggerItem: Variants = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.3, ease: "easeOut" },
  },
};

/** Hover lift for interactive cards. Spread as props on a motion element. */
export const cardHover = {
  whileHover: { y: -4 },
  transition: { duration: 0.2, ease: "easeOut" as const },
};
