"use client";

import { motion } from "framer-motion";

export function HallLighting() {
  return (
    <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* 1. Cinematic Light Beams (Volumetric light filtering down from the dark ceiling) */}
      <div className="absolute inset-x-0 top-0 h-full flex justify-between px-10 sm:px-32 opacity-25">
        {/* Left Ray (Cyan tint, angled down-right) */}
        <motion.div
          className="w-[120px] sm:w-[250px] h-[150%] origin-top-left bg-gradient-to-b from-neon-cyan/20 via-neon-cyan/5 to-transparent blur-xl"
          style={{ transform: "rotate(15deg)" }}
          animate={{
            opacity: [0.15, 0.25, 0.15],
            scaleX: [0.95, 1.05, 0.95],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* Right Ray (Purple tint, angled down-left) */}
        <motion.div
          className="w-[120px] sm:w-[250px] h-[150%] origin-top-right bg-gradient-to-b from-neon-purple/20 via-neon-purple/5 to-transparent blur-xl"
          style={{ transform: "rotate(-15deg)" }}
          animate={{
            opacity: [0.15, 0.25, 0.15],
            scaleX: [1.05, 0.95, 1.05],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* 2. Ambient Glows (Massive background radial color spots) */}
      {/* Left Ambient (Cyan) */}
      <motion.div
        className="absolute left-[-10%] top-[20%] w-[60vw] h-[60vw] max-w-[600px] rounded-full bg-neon-cyan/5 blur-[120px] mix-blend-screen"
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Right Ambient (Purple) */}
      <motion.div
        className="absolute right-[-10%] top-[20%] w-[60vw] h-[60vw] max-w-[600px] rounded-full bg-neon-purple/5 blur-[120px] mix-blend-screen"
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1.1, 1, 1.1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Center ambient mystery light */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[80vw] h-[30vh] bg-gradient-to-b from-transparent via-[#5b21b6]/3 to-transparent blur-[80px]" />

      {/* 3. Soft Volumetric Floor Fog (Multiple layered sways near the ground) */}
      {/* Fog Layer 1 */}
      <motion.div
        className="absolute bottom-[-10%] left-[-20%] w-[140%] h-[35%] bg-gradient-to-t from-[#020205] via-[#0f172a]/10 to-transparent blur-3xl opacity-60"
        animate={{
          x: [-40, 40, -40],
          y: [-5, 5, -5],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Fog Layer 2 (Cyan/blue ambient glow details inside the fog) */}
      <motion.div
        className="absolute bottom-[-5%] left-[-10%] w-[60%] h-[20%] bg-gradient-to-tr from-neon-cyan/5 via-transparent to-transparent blur-2xl"
        animate={{
          x: [20, -20, 20],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Fog Layer 3 (Purple ambient glow details inside the fog) */}
      <motion.div
        className="absolute bottom-[-5%] right-[-10%] w-[60%] h-[20%] bg-gradient-to-tl from-neon-purple/5 via-transparent to-transparent blur-2xl"
        animate={{
          x: [-20, 20, -20],
          opacity: [0.3, 0.6, 0.3],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Vignette shadows around edges */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-[#020205]/90" />
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#020205] to-transparent" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#020205] to-transparent" />
      <div className="absolute bottom-0 inset-x-0 h-16 bg-[#020205]" />
    </div>
  );
}
