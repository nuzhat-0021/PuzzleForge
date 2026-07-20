"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { FloatingParticles } from "@/components/role/FloatingParticles";

/** Deterministic stars so layout remains stable on client hydrations. */
function generateCosmicStars(count: number) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    const size = 1 + (i % 3) * 0.6; // 1px, 1.6px, 2.2px
    const opacity = 0.12 + ((i * 17) % 45) / 100; // soft opacity between 0.12 and 0.57
    const duration = 3 + (i % 5) * 1.5; // twinkle duration between 3s and 9s
    const delay = (i % 7) * 0.8;
    stars.push({
      id: i,
      left: `${(i * 13.7) % 100}%`,
      top: `${(i * 23.3) % 100}%`,
      size,
      opacity,
      duration,
      delay,
    });
  }
  return stars;
}

export function RealmBackground() {
  const stars = useMemo(() => generateCosmicStars(70), []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020208]"
      aria-hidden="true"
    >
      {/* 1. Deep cosmic night sky base gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#02030b] via-[#040817] to-[#020208]" />

      {/* 2. Deep blue cosmic nebula cloud — top-left to center */}
      <motion.div
        className="absolute -top-[15%] -left-[10%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full blur-[140px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(20, 50, 110, 0.18) 0%, rgba(12, 28, 70, 0.1) 50%, transparent 75%)",
        }}
        animate={{
          opacity: [0.35, 0.55, 0.35],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 3. Faint indigo & violet nebula cloud — bottom-right */}
      <motion.div
        className="absolute -bottom-[15%] -right-[10%] w-[65vw] h-[65vw] max-w-[750px] max-h-[750px] rounded-full blur-[150px] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(45, 25, 90, 0.16) 0%, rgba(18, 15, 50, 0.08) 55%, transparent 75%)",
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
          scale: [1.04, 1, 1.04],
        }}
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 4. Center ambient cyan-blue cosmic glow (behind cards grid) */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[55vh] max-w-[1000px] rounded-full blur-[130px] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(14, 116, 144, 0.07) 0%, rgba(30, 58, 138, 0.05) 50%, transparent 80%)",
        }}
        animate={{
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 5. Subtle twinkling stars field */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className="absolute rounded-full bg-blue-100"
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              boxShadow: star.size > 1.8 ? "0 0 3px rgba(186, 230, 253, 0.6)" : "none",
            }}
            animate={{
              opacity: [star.opacity * 0.3, star.opacity, star.opacity * 0.3],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* 6. Floating particles (ambient dust + magic motes) */}
      <FloatingParticles count={40} />

      {/* 7. Deep blue cosmic fog layer at bottom */}
      <motion.div
        className="absolute -bottom-[8%] -left-[10%] w-[120%] h-[30%] bg-gradient-to-t from-[#020208] via-[#051126]/30 to-transparent blur-2xl pointer-events-none"
        animate={{ x: [-20, 20, -20] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 8. Vignettes for crisp contrast around the viewport */}
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#020208] via-[#020208]/60 to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#020208] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#020208]/80 to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#020208]/80 to-transparent pointer-events-none" />
    </div>
  );
}
