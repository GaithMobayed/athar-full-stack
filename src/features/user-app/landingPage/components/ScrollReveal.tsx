"use client";

import type { ReactNode } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import type { Variants } from "motion/react";
import { useRef } from "react";
import { fadeUp, staggerContainer } from "@/lib/motion/variants";

const reducedMotionVariants: Variants = {
  initial: { opacity: 1, y: 0 },
  animate: { opacity: 1, y: 0 },
};

const reducedMotionStaggerVariants: Variants = {
  initial: { opacity: 1 },
  animate: {
    opacity: 1,
    transition: { staggerChildren: 0 },
  },
};

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  stagger?: boolean;
}

export function ScrollReveal({
  children,
  className,
  stagger = false,
}: ScrollRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const variants = shouldReduceMotion
    ? stagger
      ? reducedMotionStaggerVariants
      : reducedMotionVariants
    : stagger
      ? staggerContainer
      : fadeUp;

  return (
    <motion.div
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.18 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function ScrollRevealItem({ children }: { children: ReactNode }) {
  const shouldReduceMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.35 });

  return (
    <motion.div
      ref={ref}
      variants={shouldReduceMotion ? reducedMotionVariants : fadeUp}
      className="group/reveal"
      data-in-view={isInView}
    >
      {children}
    </motion.div>
  );
}
