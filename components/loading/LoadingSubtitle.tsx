"use client";

import { motion } from "framer-motion";

export function LoadingSubtitle() {
  return (
    <motion.p
      className="text-center text-muted select-none mt-4 sm:mt-5 mb-12 sm:mb-16 max-w-md px-4"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1 }}
      style={{
        fontFamily: "var(--font-cinzel), serif",
        fontSize: "clamp(0.85rem, 2vw, 1.15rem)",
        letterSpacing: "0.15em",
        fontWeight: 400,
        color: "#9494a8",
        textShadow: "0 0 15px rgba(139, 92, 246, 0.15)",
        lineHeight: 1.6,
      }}
    >
      Forge Your Own Escape Adventure
    </motion.p>
  );
}
