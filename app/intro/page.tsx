"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { LoadingParticles } from "@/components/loading/LoadingParticles";

export default function IntroPage() {
  const router = useRouter();

  return (
    <main className="relative w-full min-h-dvh flex flex-col items-center justify-center overflow-hidden bg-[#020205] text-[#e8e8f0] px-6 select-none">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(91, 33, 182, 0.06) 0%, transparent 75%)",
          boxShadow: "inset 0 0 100px 30px rgba(0,0,0,0.9)",
        }}
      />

      {/* Cohesive floating particles matching the portal */}
      <LoadingParticles count={25} />

      {/* Content card with slow reveal */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-md"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.6 }}
      >
        {/* Title */}
        <h1
          className="text-2xl sm:text-3xl font-bold tracking-[0.2em] mb-4"
          style={{
            fontFamily: "var(--font-cinzel), serif",
            background:
              "linear-gradient(135deg, #c084fc 0%, #60a5fa 50%, #22d3ee 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            textShadow: "0 0 30px rgba(168, 85, 247, 0.25)",
          }}
        >
          LOGIN HALL
        </h1>

        {/* Subtitle */}
        <p
          className="text-xs sm:text-sm text-muted/70 tracking-[0.18em] mb-12 uppercase"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
        >
          Ancient Hall — Coming Soon
        </p>

        {/* Return Button */}
        <motion.button
          onClick={() => router.push("/")}
          className="relative px-7 py-3 rounded-xl cursor-pointer font-medium tracking-widest text-xs sm:text-sm border border-neon-purple/20 hover:border-neon-cyan/40 bg-[#07070d] hover:bg-[#0c0c16] text-[#b4b4c4] hover:text-white transition-all duration-300 shadow-md hover:shadow-neon-cyan/5"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          style={{ fontFamily: "var(--font-cinzel), serif" }}
        >
          Return to Portal
        </motion.button>
      </motion.div>

      {/* Smooth entry transition cover (fades out to reveal page) */}
      <motion.div
        className="fixed inset-0 z-50 bg-[#020205] pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </main>
  );
}
