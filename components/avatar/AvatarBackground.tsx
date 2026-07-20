"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import { FloatingParticles } from "@/components/role/FloatingParticles";

/** Deterministic star field for hydration stability. */
function generateTwilightStars(count: number) {
  const stars = [];
  for (let i = 0; i < count; i++) {
    const size = 1.1 + (i % 3) * 0.7; // 1.1px, 1.8px, 2.5px
    const opacity = 0.18 + ((i * 19) % 50) / 100; // opacity between 0.18 and 0.68
    const duration = 2.8 + (i % 5) * 1.4;
    const delay = (i % 7) * 0.7;
    stars.push({
      id: i,
      left: `${(i * 14.3) % 100}%`,
      top: `${(i * 21.7) % 100}%`,
      size,
      opacity,
      duration,
      delay,
    });
  }
  return stars;
}

interface AvatarBackgroundProps {
  variant?: "blue" | "purple";
}

export function AvatarBackground({ variant = "blue" }: AvatarBackgroundProps) {
  const stars = useMemo(() => generateTwilightStars(75), []);

  const isPurple = variant === "purple";

  // Color values based on variant
  const bgBase = isPurple ? "bg-[#0a051c]" : "bg-[#060b1e]";
  const bgGradient = isPurple
    ? "bg-gradient-to-b from-[#110728] via-[#1a0e44] to-[#0c0622]"
    : "bg-gradient-to-b from-[#09122b] via-[#0e1d44] to-[#070e26]";
  
  const nebulaTopLeft = isPurple
    ? "radial-gradient(circle, rgba(124, 58, 237, 0.26) 0%, rgba(76, 29, 149, 0.15) 50%, transparent 75%)"
    : "radial-gradient(circle, rgba(30, 80, 160, 0.24) 0%, rgba(18, 45, 100, 0.14) 50%, transparent 75%)";

  const nebulaBottomRight = isPurple
    ? "radial-gradient(circle, rgba(168, 85, 247, 0.24) 0%, rgba(109, 40, 217, 0.13) 55%, transparent 75%)"
    : "radial-gradient(circle, rgba(65, 35, 115, 0.22) 0%, rgba(28, 20, 70, 0.12) 55%, transparent 75%)";

  const nebulaCenter = isPurple
    ? "radial-gradient(ellipse at center, rgba(147, 51, 234, 0.12) 0%, rgba(109, 40, 217, 0.08) 50%, transparent 80%)"
    : "radial-gradient(ellipse at center, rgba(20, 140, 210, 0.1) 0%, rgba(40, 70, 160, 0.07) 50%, transparent 80%)";

  const starColor = isPurple ? "bg-purple-100" : "bg-cyan-100";
  const starGlow = isPurple
    ? "0 0 4px rgba(233, 213, 255, 0.75)"
    : "0 0 4px rgba(186, 230, 253, 0.75)";

  const floorMist = isPurple
    ? "bg-gradient-to-t from-[#0a051c] via-[#1b0a38]/35 to-transparent"
    : "bg-gradient-to-t from-[#060b1e] via-[#0a1b38]/35 to-transparent";

  const vignetteColor = isPurple ? "#0a051c" : "#060b1e";

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-0 overflow-hidden ${bgBase}`}
      aria-hidden="true"
    >
      {/* 1. Base gradient */}
      <div className={`absolute inset-0 ${bgGradient}`} />

      {/* 2. Enhanced cosmic nebula cloud — top-left to center */}
      <motion.div
        className="absolute -top-[12%] -left-[8%] w-[75vw] h-[75vw] max-w-[850px] max-h-[850px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: nebulaTopLeft }}
        animate={{
          opacity: [0.45, 0.65, 0.45],
          scale: [1, 1.06, 1],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 3. Violet-magenta nebula — bottom-right */}
      <motion.div
        className="absolute -bottom-[12%] -right-[8%] w-[70vw] h-[70vw] max-w-[800px] max-h-[800px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: nebulaBottomRight }}
        animate={{
          opacity: [0.4, 0.6, 0.4],
          scale: [1.05, 1, 1.05],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 4. Center ambient twilight wash */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[85vw] h-[60vh] max-w-[1050px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: nebulaCenter }}
        animate={{
          opacity: [0.5, 0.7, 0.5],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* 5. Twilight twinkling stars field */}
      <div className="absolute inset-0">
        {stars.map((star) => (
          <motion.div
            key={star.id}
            className={`absolute rounded-full ${starColor}`}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              boxShadow: star.size > 1.8 ? starGlow : "none",
            }}
            animate={{
              opacity: [star.opacity * 0.35, star.opacity, star.opacity * 0.35],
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

      {/* 6. Floating ambient particles */}
      <FloatingParticles count={45} />

      {/* 7. Soft volumetric floor mist */}
      <motion.div
        className={`absolute -bottom-[6%] -left-[10%] w-[120%] h-[32%] ${floorMist} blur-2xl pointer-events-none`}
        animate={{ x: [-25, 25, -25] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* 8. Crisp framing vignettes */}
      <div
        className="absolute inset-x-0 top-0 h-32 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, ${vignetteColor}, ${vignetteColor}99 60%, transparent)`,
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-24 pointer-events-none"
        style={{
          background: `linear-gradient(to top, ${vignetteColor}, transparent)`,
        }}
      />
      <div
        className="absolute inset-y-0 left-0 w-16 pointer-events-none"
        style={{
          background: `linear-gradient(to right, ${vignetteColor}b3, transparent)`,
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-16 pointer-events-none"
        style={{
          background: `linear-gradient(to left, ${vignetteColor}b3, transparent)`,
        }}
      />
    </div>
  );
}
