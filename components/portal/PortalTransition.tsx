"use client";

import { AnimatePresence, motion } from "framer-motion";
import { LoadingScreen } from "@/components/portal/LoadingScreen";

interface PortalTransitionProps {
  isOpen: boolean;
  onLoadingComplete: () => void;
}

export function PortalTransition({ isOpen, onLoadingComplete }: PortalTransitionProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Entering PuzzleForge portal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          <motion.div
            className="absolute inset-0 bg-[#04040a]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <motion.div
            className="absolute inset-0 grid-bg opacity-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.4 }}
            aria-hidden="true"
          />

          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-purple/20 blur-[120px]"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1.2, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            aria-hidden="true"
          />

          <motion.div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-neon-cyan/20"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 2.5, opacity: [0, 0.6, 0] }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            aria-hidden="true"
          />

          <LoadingScreen isActive={isOpen} onComplete={onLoadingComplete} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
