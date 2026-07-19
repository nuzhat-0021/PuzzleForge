"use client";

import { motion } from "framer-motion";
import { Puzzle } from "lucide-react";

export function AnimatedLogo() {
  return (
    <motion.div
      className="relative flex flex-col items-center"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        className="relative flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-neon-purple to-neon-blue neon-glow sm:h-28 sm:w-28"
        animate={{
          boxShadow: [
            "0 0 30px rgba(168, 85, 247, 0.4), 0 0 60px rgba(59, 130, 246, 0.2)",
            "0 0 50px rgba(168, 85, 247, 0.6), 0 0 80px rgba(34, 211, 238, 0.3)",
            "0 0 30px rgba(168, 85, 247, 0.4), 0 0 60px rgba(59, 130, 246, 0.2)",
          ],
          scale: [1, 1.05, 1],
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <Puzzle className="h-12 w-12 text-white sm:h-14 sm:w-14" strokeWidth={2} />
      </motion.div>

      <motion.h1
        className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl"
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="gradient-text">Puzzle</span>
        <span className="text-foreground">Forge</span>
      </motion.h1>
    </motion.div>
  );
}
