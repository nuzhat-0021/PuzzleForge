"use client";

import { motion } from "framer-motion";
import { FloatingParticles } from "@/components/role/FloatingParticles";

export function RealmBackground() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#020205]"
      aria-hidden="true"
    >
      {/* Ambient floating particles (dust + magic motes) */}
      <FloatingParticles count={40} />

      {/* Cyan ambient glow — top-left */}
      <motion.div
        className="absolute -left-[15%] -top-[10%] w-[55vw] h-[55vw] max-w-[550px] max-h-[550px] rounded-full bg-cyan-500/[0.04] blur-[140px]"
        animate={{ opacity: [0.3, 0.5, 0.3], scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Purple ambient glow — bottom-right */}
      <motion.div
        className="absolute -right-[15%] -bottom-[10%] w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full bg-purple-600/[0.04] blur-[140px]"
        animate={{ opacity: [0.25, 0.45, 0.25], scale: [1.08, 1, 1.08] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Center mystical wash behind grid area */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[50vh] max-w-[900px] rounded-full bg-gradient-to-br from-cyan-500/[0.02] via-purple-500/[0.02] to-transparent blur-[100px]" />

      {/* Volumetric floor fog — layer 1 */}
      <motion.div
        className="absolute -bottom-[12%] -left-[10%] w-[120%] h-[35%] bg-gradient-to-t from-[#020205] via-slate-900/[0.06] to-transparent blur-2xl"
        animate={{ x: [-30, 30, -30] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Volumetric floor fog — layer 2 (cyan tint) */}
      <motion.div
        className="absolute -bottom-[5%] left-[10%] w-[50%] h-[18%] bg-gradient-to-tr from-cyan-500/[0.03] to-transparent blur-2xl"
        animate={{ x: [15, -15, 15], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Vignette: top fade into darkness */}
      <div className="absolute inset-x-0 top-0 h-36 bg-gradient-to-b from-[#020205] via-[#020205]/60 to-transparent" />

      {/* Vignette: bottom fade */}
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#020205] to-transparent" />

      {/* Vignette: side fades */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-[#020205]/80 to-transparent" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-[#020205]/80 to-transparent" />
    </div>
  );
}
