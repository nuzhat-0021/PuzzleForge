"use client";

import { motion } from "framer-motion";

export function LoadingLogo() {
  return (
    <motion.div
      className="flex items-center justify-center mb-8"
      initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
      animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className="relative"
        style={{ animation: "glow-pulse 4s ease-in-out infinite" }}
      >
        <svg
          width="110"
          height="120"
          viewBox="0 0 110 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="sm:w-[130px] sm:h-[140px]"
        >
          {/* Outer runic hex shield */}
          <motion.path
            d="M55 5 L97 32 L97 88 L55 115 L13 88 L13 32 Z"
            stroke="url(#loading-emblem-stroke)"
            strokeWidth="2"
            fill="rgba(7, 7, 13, 0.75)"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.2, ease: "easeInOut" }}
          />

          {/* Inner floating power ring */}
          <motion.circle
            cx="55"
            cy="60"
            r="32"
            stroke="url(#loading-emblem-ring)"
            strokeWidth="1.5"
            fill="none"
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
            style={{ transformOrigin: "55px 60px" }}
          />

          {/* Puzzle piece - central locking mechanism */}
          <motion.path
            d="M48 48 C48 45.8 49.8 44 52 44 L58 44 C60.2 44 62 45.8 62 48 L62 52 C64.2 52 66 53.8 66 56 L66 62 C66 64.2 64.2 66 62 66 L58 66 C58 68.2 56.2 70 54 70 L48 70 C45.8 70 44 68.2 44 66 L44 60 C44 57.8 45.8 56 48 56 L48 52 C45.8 52 44 50.2 44 48 L44 48 Z"
            fill="rgba(34, 211, 238, 0.15)"
            stroke="rgba(34, 211, 238, 0.75)"
            strokeWidth="1.5"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.6, duration: 1.5, ease: "easeOut" }}
            style={{ transformOrigin: "55px 60px" }}
          />

          {/* Glowing central crystal core */}
          <circle
            cx="55"
            cy="60"
            r="4.5"
            fill="rgba(168, 85, 247, 0.95)"
            style={{ filter: "drop-shadow(0 0 6px #a855f7)" }}
          />

          {/* Gradients */}
          <defs>
            <linearGradient id="loading-emblem-stroke" x1="13" y1="5" x2="97" y2="115">
              <stop offset="0%" stopColor="#a855f7" />
              <stop offset="50%" stopColor="#3b82f6" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
            <linearGradient id="loading-emblem-ring" x1="23" y1="28" x2="87" y2="92">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#5b21b6" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </motion.div>
  );
}
