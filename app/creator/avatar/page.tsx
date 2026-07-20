"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { AvatarBackground } from "@/components/avatar/AvatarBackground";
import { AvatarGrid, CREATOR_REALM_AVATARS } from "@/components/avatar/AvatarGrid";

export default function CreatorAvatarPage() {
  const router = useRouter();
  const [selectedRealm, setSelectedRealm] = useState<string>("Forgotten Castle");
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedRealm = localStorage.getItem("selectedRealm");
      if (savedRealm && CREATOR_REALM_AVATARS[savedRealm]) {
        setSelectedRealm(savedRealm);
      }
    }
    setIsLoaded(true);
  }, []);

  const handleRealmChange = (realm: string) => {
    setSelectedRealm(realm);
    if (typeof window !== "undefined") {
      localStorage.setItem("selectedRealm", realm);
    }
  };

  const realmAccent = CREATOR_REALM_AVATARS[selectedRealm]?.accentColor || "#60a5fa";

  return (
    <main className="relative w-full min-h-dvh flex flex-col items-center overflow-hidden bg-[#0a051c] text-[#e8e8f0] select-none">
      {/* Twilight Magical Purple Cosmic Background for Creator */}
      <AvatarBackground variant="purple" />

      {/* Page Content */}
      <div className="relative z-10 flex flex-col items-center w-full py-12 sm:py-16 px-4">
        {/* Header */}
        <motion.div
          className="flex flex-col items-center text-center mb-8 sm:mb-10"
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          {/* Creator Realm badge indicator */}
          <motion.div
            className="mb-3 px-4 py-1 rounded-full border text-[11px] font-semibold tracking-[0.25em] uppercase backdrop-blur-md"
            style={{
              borderColor: `${realmAccent}44`,
              backgroundColor: `${realmAccent}12`,
              color: realmAccent,
              boxShadow: `0 0 16px ${realmAccent}20`,
            }}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            Creator Realm: {selectedRealm}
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
              filter: "drop-shadow(0 0 24px rgba(168, 85, 247, 0.3))",
            }}
          >
            Choose Your Avatar
          </h1>

          {/* Subtitle */}
          <p
            className="text-xs sm:text-sm md:text-base text-stone-300 font-medium tracking-[0.14em] max-w-xl leading-relaxed uppercase"
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Select the identity that will forge your worlds.
          </p>
        </motion.div>

        {/* Realm Selector Filter Pills */}
        <motion.div
          className="flex flex-wrap items-center justify-center gap-2 mb-10 max-w-4xl"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {Object.keys(CREATOR_REALM_AVATARS).map((realmKey) => {
            const isActive = realmKey === selectedRealm;
            const accent = CREATOR_REALM_AVATARS[realmKey].accentColor;

            return (
              <button
                key={realmKey}
                onClick={() => handleRealmChange(realmKey)}
                className={`px-3.5 py-1.5 rounded-lg text-[11px] sm:text-xs font-medium tracking-wider transition-all duration-300 cursor-pointer border ${
                  isActive
                    ? "bg-[#0b1638] text-white shadow-lg"
                    : "bg-[#080e24]/60 text-stone-400 border-stone-800 hover:border-stone-600 hover:text-stone-200"
                }`}
                style={{
                  fontFamily: "var(--font-cinzel), serif",
                  borderColor: isActive ? accent : undefined,
                  boxShadow: isActive ? `0 0 14px ${accent}30` : "none",
                }}
              >
                {realmKey}
              </button>
            );
          })}
        </motion.div>

        {/* Creator Avatar Cards Grid */}
        {isLoaded && (
          <AvatarGrid
            selectedRealm={selectedRealm}
            role="creator"
            targetPath="/creator/dashboard"
          />
        )}

        {/* Navigation Actions */}
        <motion.div
          className="mt-12 sm:mt-16 flex flex-col sm:flex-row items-center gap-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <motion.button
            onClick={() => router.push("/creator/theme")}
            className="relative px-6 py-3 rounded-xl cursor-pointer font-medium tracking-widest text-xs sm:text-sm border border-neon-purple/30 hover:border-neon-purple/70 bg-[#070e24] hover:bg-[#0c183d] text-[#c4c4dc] hover:text-white transition-all duration-300 shadow-md hover:shadow-neon-purple/10"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            style={{ fontFamily: "var(--font-cinzel), serif" }}
          >
            Change Realm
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
        </motion.div>
      </div>

      {/* Cinematic entrance fade */}
      <motion.div
        className="fixed inset-0 z-50 bg-[#0a051c] pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </main>
  );
}
