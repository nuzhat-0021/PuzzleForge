"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AvatarBackground } from "@/components/avatar/AvatarBackground";

export default function CreatorDashboardPage() {
  const router = useRouter();
  const [role, setRole] = useState<string>("Creator");
  const [realm, setRealm] = useState<string>("Forgotten Castle");
  const [avatar, setAvatar] = useState<string>("Royal Architect");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedRole = localStorage.getItem("selectedRole");
      const savedRealm = localStorage.getItem("selectedRealm");
      const savedAvatar = localStorage.getItem("selectedAvatar");

      if (savedRole) setRole(savedRole);
      if (savedRealm) setRealm(savedRealm);
      if (savedAvatar) setAvatar(savedAvatar);
    }
    setIsLoaded(true);
  }, []);

  return (
    <main className="relative w-full min-h-dvh flex flex-col items-center justify-center overflow-hidden bg-[#0a051c] text-[#e8e8f0] px-6 select-none">
      {/* Background */}
      <AvatarBackground variant="purple" />

      {/* Content Container */}
      <motion.div
        className="relative z-10 flex flex-col items-center text-center max-w-xl py-12"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        {/* Creator Crest Emblem */}
        <motion.div
          className="mb-6 p-5 rounded-2xl border border-neon-purple/30 bg-[#0c0828]/80 shadow-[0_0_30px_rgba(168,85,247,0.18)] relative"
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="drop-shadow-[0_0_12px_rgba(168,85,247,0.4)]">
            <polygon points="40,8 72,24 72,56 40,72 8,56 8,24" stroke="#a855f7" strokeWidth="2" fill="rgba(168,85,247,0.06)" />
            <path d="M28 32 H52 M40 32 V54" stroke="#67e8f9" strokeWidth="2" strokeLinecap="round" />
            <circle cx="40" cy="40" r="4" fill="#a855f7" />
          </svg>
        </motion.div>

        {/* Title */}
        <h1
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.22em] mb-3 uppercase"
          style={{
            fontFamily: "var(--font-cinzel), serif",
            background: "linear-gradient(135deg, #c084fc 0%, #a855f7 50%, #38bdf8 100%)",
            WebkitBackgroundClip: "text",
            backgroundClip: "text",
            color: "transparent",
            filter: "drop-shadow(0 0 20px rgba(168, 85, 247, 0.25))",
          }}
        >
          Creator Dashboard
        </h1>

        {/* Subtitle */}
        <p
          className="text-xs sm:text-sm text-stone-300 font-medium tracking-[0.16em] mb-8 uppercase"
          style={{ fontFamily: "var(--font-cinzel), serif" }}
        >
          Coming next...
        </p>

        {/* Saved Identity Summary Card */}
        {isLoaded && (
          <motion.div
            className="w-full p-6 mb-10 rounded-xl border border-stone-700/60 bg-[#0c0d28]/70 backdrop-blur-md shadow-xl flex flex-col gap-4 text-left"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs uppercase tracking-widest text-stone-400" style={{ fontFamily: "var(--font-cinzel), serif" }}>
                Role
              </span>
              <span className="text-sm font-semibold tracking-wider text-neon-purple uppercase">
                {role}
              </span>
            </div>

            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <span className="text-xs uppercase tracking-widest text-stone-400" style={{ fontFamily: "var(--font-cinzel), serif" }}>
                Chosen Realm
              </span>
              <span className="text-sm font-semibold tracking-wider text-cyan-400 uppercase">
                {realm}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-stone-400" style={{ fontFamily: "var(--font-cinzel), serif" }}>
                Chosen Avatar
              </span>
              <span className="text-sm font-semibold tracking-wider text-amber-300 uppercase">
                {avatar}
              </span>
            </div>
          </motion.div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4">
          <motion.button
            onClick={() => router.push("/creator/avatar")}
            className="relative px-6 py-3 rounded-xl cursor-pointer font-medium tracking-widest text-xs sm:text-sm border border-neon-purple/30 hover:border-neon-purple/70 bg-[#070e24] hover:bg-[#0c183d] text-[#c4c4dc] hover:text-white transition-all duration-300 shadow-md hover:shadow-neon-purple/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Change Avatar
          </motion.button>

          <motion.button
            onClick={() => router.push("/role")}
            className="relative px-6 py-3 rounded-xl cursor-pointer font-medium tracking-widest text-xs sm:text-sm border border-stone-800 hover:border-stone-600 bg-[#070e24] hover:bg-[#0c1430] text-[#8e8e9e] hover:text-stone-300 transition-all duration-300"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Return to Hall
          </motion.button>
        </div>
      </motion.div>

      {/* Entrance Fade */}
      <motion.div
        className="fixed inset-0 z-50 bg-[#0a051c] pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </main>
  );
}
