"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type FadeInProps = {
  children: ReactNode;
  className?: string;
  as?: "div" | "section";
};

export function FadeIn({ children, className, as = "div" }: FadeInProps) {
  const reduce = useReducedMotion();
  const props = {
    className,
    initial: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
    children,
  };

  if (as === "section") {
    return <motion.section {...props} />;
  }
  return <motion.div {...props} />;
}
