"use client";

import { AnimatePresence, motion } from "framer-motion";

interface LoadingTipProps {
  tip: string;
}

export function LoadingTip({ tip }: LoadingTipProps) {
  return (
    <div className="relative h-6 w-full max-w-md overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.p
          key={tip}
          className="absolute inset-x-0 text-center text-sm font-medium text-neon-cyan/90"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {tip}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
