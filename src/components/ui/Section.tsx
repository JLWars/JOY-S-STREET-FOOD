"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

type SectionProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  initialX?: number;
  initialY?: number;
};

export function Section({
  children,
  className,
  delay = 0,
  initialX = 0,
  initialY = 16,
}: SectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, x: initialX, y: initialY }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.section>
  );
}
