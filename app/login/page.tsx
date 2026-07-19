"use client";

import { motion } from "framer-motion";
import { LoginCard } from "@/components/login";
import { LoadingParticles } from "@/components/loading/LoadingParticles";

export default function LoginPage() {
  return (
    <main className="relative w-full min-h-dvh flex flex-col items-center justify-center overflow-hidden bg-[#020205] text-[#e8e8f0] px-6 select-none">
      {/* Background radial glow */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(91, 33, 182, 0.05) 0%, transparent 80%)",
          boxShadow: "inset 0 0 100px 30px rgba(0,0,0,0.9)",
        }}
      />

      {/* Floating particles */}
      <LoadingParticles count={30} />

      {/* Content wrapper */}
      <motion.div
        className="relative z-10 flex flex-col items-center w-full max-w-md"
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      >
        <LoginCard />
      </motion.div>

      {/* Smooth entry fade overlay */}
      <motion.div
        className="fixed inset-0 z-50 bg-[#020205] pointer-events-none"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
    </main>
  );
}
