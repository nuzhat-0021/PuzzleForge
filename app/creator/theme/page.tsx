"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { RealmBackground } from "@/components/realm/RealmBackground";
import { RealmGrid } from "@/components/realm/RealmGrid";

export default function CreatorThemePage() {
  const router = useRouter();

  return (
    <main className="relative w-full min-h-dvh flex flex-col items-center overflow-hidden bg-[#020205] text-[#e8e8f0] select-none">
      {/* Atmospheric backdrop (identical to Player Realm page) */}
      <RealmBackground />

      {/* Page content */}
      <div className="relative z-10 flex flex-col items-center w-full py-14 sm:py-20 px-4">
        {/* Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-12 sm:mb-16"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          {/* Title */}
          <h1
            className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.22em] mb-4 uppercase"
            style={{
              fontFamily: "var(--font-cinzel), serif",
              background: "linear-gradient(135deg, #a855f7 0%, #3b82f6 50%, #22d3ee 100%)",
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 22px rgba(168, 85, 247, 0.25))",
            }}
          >
            Choose Your Realm
          </h1>

          {/* Subtitle */}
          <p
            className="text-xs sm:text-sm md:text-base text-stone-400 font-medium tracking-[0.14em] max-w-md leading-relaxed uppercase"
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Select the world where your imagination will come to life.
          </p>
        </motion.div>

        {/* Realm Cards Grid for Creator flow */}
        <RealmGrid targetPath="/creator/avatar" role="creator" />

        {/* Back navigation */}
        <motion.div
          className="mt-14 sm:mt-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
        >
          <motion.button
            onClick={() => router.push("/role")}
            className="relative px-7 py-3 rounded-xl cursor-pointer font-medium tracking-widest text-xs sm:text-sm border border-neon-purple/20 hover:border-neon-cyan/40 bg-[#07070d] hover:bg-[#0c0c16] text-[#b4b4c4] hover:text-white transition-all duration-300 shadow-md hover:shadow-neon-cyan/5"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Return to Hall
          </motion.button>
        </motion.div>
      </div>

      {/* Cinematic entrance fade */}
      <motion.div
        className="fixed inset-0 z-50 bg-[#020205] pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
    </main>
  );
}
