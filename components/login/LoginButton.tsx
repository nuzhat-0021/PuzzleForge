"use client";

import { motion } from "framer-motion";

interface LoginButtonProps {
  children: React.ReactNode;
  disabled?: boolean;
}

export function LoginButton({ children, disabled = false }: LoginButtonProps) {
  return (
    <motion.button
      type="submit"
      disabled={disabled}
      className="relative w-full py-3.5 rounded-xl cursor-pointer overflow-hidden group select-none border border-transparent font-semibold tracking-[0.18em] text-sm sm:text-base"
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      style={{
        fontFamily: "var(--font-cinzel), serif",
      }}
    >
      {/* Background neon glow haze */}
      <div
        className="absolute -inset-1 bg-gradient-to-r from-neon-purple to-neon-cyan blur-md rounded-xl opacity-35 group-hover:opacity-60 transition-opacity duration-500 pointer-events-none"
        style={{ opacity: disabled ? 0.15 : undefined }}
      />

      {/* Button center body */}
      <div className="absolute inset-[1px] bg-[#07070d] rounded-[11px] z-10 transition-colors group-hover:bg-[#0c0c16] duration-300" />

      {/* Shimmer animation strip */}
      {!disabled && (
        <div
          className="absolute inset-0 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent z-0 opacity-30 group-hover:opacity-80 transition-opacity duration-300"
          style={{
            backgroundSize: "200% 100%",
            animation: "shimmer 3s infinite linear",
          }}
        />
      )}

      {/* Thin colored border */}
      <div className="absolute inset-0 border border-neon-purple/20 rounded-xl group-hover:border-neon-cyan/35 transition-colors duration-300 z-20" />

      {/* Button content */}
      <span className="relative z-20 bg-gradient-to-r from-[#e8e8f0] to-[#b4b4c4] bg-clip-text text-transparent group-hover:from-white group-hover:to-[#e8e8f8] transition-all duration-300">
        {children}
      </span>
    </motion.button>
  );
}
