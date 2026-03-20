"use client";

import { motion, useScroll } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      aria-hidden
      className="fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-gradient-to-r from-transparent via-primary/70 to-transparent"
      style={{ scaleX: scrollYProgress }}
    />
  );
}

