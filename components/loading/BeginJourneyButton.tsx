"use client";

import { motion } from "framer-motion";

interface BeginJourneyButtonProps {
  onClick: () => void;
}

export function BeginJourneyButton({ onClick }: BeginJourneyButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative px-8 py-3.5 sm:px-10 sm:py-4 rounded-xl cursor-pointer overflow-hidden group select-none border border-transparent font-medium tracking-[0.2em]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 1.5 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      style={{
        fontFamily: "var(--font-cinzel), serif",
        fontSize: "clamp(0.85rem, 1.8vw, 1.05rem)",
      }}
    >
      {/* Ambient background glow behind the button */}
      <div className="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-cyan opacity-40 blur-md rounded-xl group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />

      {/* Button container body */}
      <div className="absolute inset-[1px] bg-[#07070d] rounded-[11px] z-10 transition-colors group-hover:bg-[#0c0c16] duration-300" />

      {/* Animated glowing border trail */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/50 to-transparent z-0 opacity-40 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          backgroundSize: "200% 100%",
          animation: "shimmer 2.5s infinite linear",
        }}
      />

      {/* Outer border stroke */}
      <div className="absolute inset-0 border border-neon-purple/20 rounded-xl group-hover:border-neon-cyan/40 transition-colors duration-300 z-20" />

      {/* Button content */}
      <span className="relative z-20 bg-gradient-to-r from-[#e8e8f0] to-[#b4b4c4] bg-clip-text text-transparent group-hover:from-white group-hover:to-[#d8d8e8] transition-all duration-300">
        BEGIN JOURNEY
      </span>
    </motion.button>
  );
}
