"use client";

import { motion } from "framer-motion";

export function Reveal({ children, delay = 0, className }) {
  const MotionDiv = motion.div;

  return (
    <MotionDiv
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </MotionDiv>
  );
}

