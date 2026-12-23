"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion } from "framer-motion";

type RiseProps = { children: ReactNode; className?: string; delay?: number; distance?: number; as?: "div" | "li" };

/** Moves content into place on scroll. It never hides it, so the page reads without JavaScript. */
export function Rise({ children, className, delay = 0, distance = 48, as = "div" }: RiseProps) {
  const Tag = as === "li" ? motion.li : motion.div;
  return (
    <MotionConfig reducedMotion="user">
      <Tag
        initial={{ y: distance }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ type: "spring", stiffness: 120, damping: 17, delay }}
        className={className}
      >
        {children}
      </Tag>
    </MotionConfig>
  );
}
