"use client";

import { motion } from "framer-motion";

export function LoadingTitle() {
  return (
    <motion.h1
      className="text-center select-none"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
      style={{
        fontFamily: "var(--font-cinzel), serif",
        fontSize: "clamp(2.2rem, 7vw, 5rem)",
        fontWeight: 700,
        letterSpacing: "0.2em",
        background:
          "linear-gradient(135deg, #c084fc 0%, #60a5fa 50%, #22d3ee 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        color: "transparent",
        textShadow:
          "0 0 35px rgba(168, 85, 247, 0.45), 0 0 70px rgba(59, 130, 246, 0.25)",
        lineHeight: 1.15,
        paddingLeft: "0.2em", // offsets letter spacing to center correctly
      }}
    >
      PUZZLEFORGE
    </motion.h1>
  );
}
