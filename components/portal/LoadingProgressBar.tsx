"use client";

import { motion } from "framer-motion";

interface LoadingProgressBarProps {
  progress: number;
}

export function LoadingProgressBar({ progress }: LoadingProgressBarProps) {
  const clampedProgress = Math.min(100, Math.max(0, progress));

  return (
    <div className="w-full max-w-md">
      <div className="mb-2 flex items-center justify-between text-xs font-medium">
        <span className="text-muted">Initializing portal</span>
        <span className="tabular-nums text-neon-cyan">{Math.round(clampedProgress)}%</span>
      </div>
      <div className="relative h-2 overflow-hidden rounded-full border border-neon-purple/30 bg-surface-elevated">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-neon-purple via-neon-blue to-neon-cyan"
          style={{ width: `${clampedProgress}%` }}
          transition={{ duration: 0.1, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-transparent via-white/30 to-transparent"
          style={{ width: `${clampedProgress}%` }}
          animate={{ opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>
    </div>
  );
}
