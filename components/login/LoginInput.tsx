"use client";

import { useId } from "react";
import { motion } from "framer-motion";

interface LoginInputProps {
  label: string;
  type: "email" | "password";
  value: string;
  onChange: (val: string) => void;
  error?: string;
  placeholder?: string;
  required?: boolean;
}

export function LoginInput({
  label,
  type,
  value,
  onChange,
  error,
  placeholder,
  required = false,
}: LoginInputProps) {
  const inputId = useId();

  return (
    <div className="w-full flex flex-col items-start select-none">
      {/* Label */}
      <label
        htmlFor={inputId}
        className="text-xs sm:text-sm font-semibold tracking-widest text-muted/80 uppercase mb-2"
        style={{ fontFamily: "var(--font-cinzel), serif" }}
      >
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>

      {/* Input wrapper */}
      <div className="relative w-full">
        <input
          id={inputId}
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-3 bg-[#0c0c16]/80 text-[#e8e8f0] rounded-xl border border-stone-800/60 focus:border-neon-purple/50 focus:outline-none focus:ring-1 focus:ring-neon-purple/35 placeholder:text-muted/40 text-sm sm:text-base tracking-wide transition-all duration-300 shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)]"
        />

        {/* Glow border overlay on focus */}
        <div className="absolute -inset-[1px] bg-gradient-to-r from-neon-purple/30 to-neon-cyan/20 rounded-xl pointer-events-none opacity-0 focus-within:opacity-100 transition-opacity duration-300 -z-10" />
      </div>

      {/* Error state */}
      {error && (
        <motion.p
          className="text-xs text-red-400/90 mt-1.5 ml-1 font-medium tracking-wide"
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {error}
        </motion.p>
      )}
    </div>
  );
}
