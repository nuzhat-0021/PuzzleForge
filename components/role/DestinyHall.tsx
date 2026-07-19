"use client";

import { motion } from "framer-motion";
import { HallLighting } from "./HallLighting";
import { FloatingParticles } from "./FloatingParticles";
import { DestinyDoor } from "./DestinyDoor";

export function DestinyHall() {
  return (
    <main className="relative w-full min-h-dvh flex flex-col justify-between items-center overflow-hidden bg-[#020205] text-[#e8e8f0] select-none py-12 px-6">
      
      {/* 1. Hall Background and Lighting layers */}
      <HallLighting />

      {/* 2. Floating dust and magical particles */}
      <FloatingParticles count={50} />

      {/* 3. Immersive Architectural Elements: Massive Stone Pillars */}
      {/* Left Stone Pillar */}
      <div className="absolute left-0 inset-y-0 w-[40px] sm:w-[100px] md:w-[140px] h-full bg-gradient-to-r from-[#030306] via-[#090912] to-transparent border-r border-stone-900/60 z-20 pointer-events-none flex flex-col justify-between py-20 opacity-90">
        {/* Pillar joints (stone block lines) */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-full h-[1px] bg-stone-950/80 shadow-[0_1px_0_rgba(255,255,255,0.02)]" />
        ))}
      </div>

      {/* Right Stone Pillar */}
      <div className="absolute right-0 inset-y-0 w-[40px] sm:w-[100px] md:w-[140px] h-full bg-gradient-to-l from-[#030306] via-[#090912] to-transparent border-l border-stone-900/60 z-20 pointer-events-none flex flex-col justify-between py-20 opacity-90">
        {/* Pillar joints (stone block lines) */}
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-full h-[1px] bg-stone-950/80 shadow-[0_1px_0_rgba(255,255,255,0.02)]" />
        ))}
      </div>

      {/* Ceiling Fade Overlay (fading the top into absolute darkness) */}
      <div className="absolute top-0 inset-x-0 h-48 bg-gradient-to-b from-[#020205] via-[#020205]/75 to-transparent z-10 pointer-events-none" />

      {/* 4. Cinematic Title Section */}
      <motion.div
        className="relative z-30 flex flex-col items-center max-w-2xl mt-8 sm:mt-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
      >
        {/* Title */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.25em] mb-4 uppercase"
          style={{
            fontFamily: "var(--font-cinzel), serif",
            background: "linear-gradient(135deg, #a855f7 0%, #3b82f6 50%, #22d3ee 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 0 25px rgba(168, 85, 247, 0.3))",
          }}
        >
          Choose Your Destiny
        </h1>
        
        {/* Subtitle */}
        <p
          className="text-xs sm:text-sm md:text-base text-stone-400 font-medium tracking-[0.15em] max-w-lg leading-relaxed uppercase"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
        >
          Every great journey begins with a single choice.
        </p>
      </motion.div>

      {/* 5. Center Interactive Doors Section */}
      <div className="relative z-30 flex flex-col md:flex-row items-center justify-center gap-10 md:gap-16 w-full max-w-4xl my-10">
        {/* PLAYER Door */}
        <DestinyDoor
          title="PLAYER"
          subtitle="Embark on legendary escape room adventures."
          role="player"
          href="/player/theme"
        />

        {/* CREATOR Door */}
        <DestinyDoor
          title="CREATOR"
          subtitle="Forge magical worlds for others to conquer."
          role="creator"
          href="/creator/theme"
        />
      </div>

      {/* Footer Branding Decor */}
      <motion.div
        className="relative z-30 opacity-40 hover:opacity-75 transition-opacity duration-300 pointer-events-none mt-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.3 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-[10px] sm:text-xs font-sans tracking-[0.4em] uppercase text-stone-500">
          PuzzleForge · Version 1.0
        </span>
      </motion.div>

      {/* 6. Smooth Entrance Cinematic cover fade */}
      <motion.div
        className="fixed inset-0 z-50 bg-[#020205] pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
      />
    </main>
  );
}
