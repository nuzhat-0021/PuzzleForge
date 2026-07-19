"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";

interface DestinyDoorProps {
  title: string;
  subtitle: string;
  role: "player" | "creator";
  href: string;
}

export function DestinyDoor({ title, subtitle, role, href }: DestinyDoorProps) {
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const isPlayer = role === "player";
  const glowColor = isPlayer ? "rgba(103, 232, 249, 0.4)" : "rgba(168, 85, 247, 0.4)";
  const hoverGlowColor = isPlayer ? "rgba(103, 232, 249, 0.75)" : "rgba(168, 85, 247, 0.75)";
  const borderGlowClass = isPlayer ? "shadow-[0_0_30px_rgba(103,232,249,0.15)]" : "shadow-[0_0_30px_rgba(168,85,247,0.15)]";
  const borderHoverGlowClass = isPlayer ? "shadow-[0_0_50px_rgba(103,232,249,0.45)]" : "shadow-[0_0_50px_rgba(168,85,247,0.45)]";

  const handleDoorClick = () => {
    if (isClicked) return;
    setIsClicked(true);
    // Visual feedback delay before navigation to support smooth page transition
    setTimeout(() => {
      router.push(href);
    }, 1000);
  };

  // Mock SVGs for ancient runes
  const runes = isPlayer ? (
    // Cyan Runes (Player)
    <svg className="w-16 h-16 transition-all duration-500" viewBox="0 0 100 100" fill="none">
      <motion.path
        d="M20,50 L50,20 L80,50 L50,80 Z M50,20 L50,80 M20,50 L80,50"
        stroke={isHovered ? "#67e8f9" : "#0891b2"}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          filter: isHovered 
            ? "drop-shadow(0 0 8px rgba(103, 232, 249, 0.8))"
            : "drop-shadow(0 0 2px rgba(103, 232, 249, 0.2))",
        }}
        animate={isHovered ? {
          strokeDasharray: ["0, 100", "100, 0"],
          strokeDashoffset: [100, 0]
        } : {}}
        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
      />
      <circle cx="50" cy="50" r="8" stroke={isHovered ? "#22d3ee" : "#0e7490"} strokeWidth="2" fill="rgba(11,11,18,0.7)" />
    </svg>
  ) : (
    // Purple Runes & Cracks (Creator)
    <svg className="w-16 h-16 transition-all duration-500" viewBox="0 0 100 100" fill="none">
      <motion.path
        d="M30,30 L70,30 L50,75 Z M50,30 L50,75 M30,30 C30,30 50,45 70,30"
        stroke={isHovered ? "#c084fc" : "#7c3aed"}
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          filter: isHovered 
            ? "drop-shadow(0 0 8px rgba(168, 85, 247, 0.8))"
            : "drop-shadow(0 0 2px rgba(168, 85, 247, 0.2))",
        }}
        animate={isHovered ? {
          rotateY: [0, 180, 360],
        } : {}}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />
      {/* Mystical energy cracks around the center */}
      <motion.path
        d="M10,80 L25,70 L35,75 M90,80 L75,70 L65,75"
        stroke={isHovered ? "#a855f7" : "#6d28d9"}
        strokeWidth="1.5"
        strokeLinecap="round"
        animate={{ opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
    </svg>
  );

  return (
    <motion.div
      onClick={handleDoorClick}
      className={`relative w-full max-w-[320px] aspect-[5/8] cursor-pointer rounded-2xl overflow-hidden border border-stone-800/80 bg-gradient-to-b from-[#0a0a14] to-[#040409] flex flex-col items-center justify-between p-8 group select-none transition-all duration-500 ${
        isHovered ? borderHoverGlowClass : borderGlowClass
      }`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ scale: 1.03, y: -6 }}
      whileTap={{ scale: 0.98 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* 1. Behind the Door: Backlit Aura Glow */}
      <div
        className="absolute inset-0 z-0 transition-opacity duration-700 pointer-events-none opacity-40 group-hover:opacity-75"
        style={{
          background: `radial-gradient(circle at 50% 45%, ${
            isHovered ? hoverGlowColor : glowColor
          } 0%, transparent 65%)`,
        }}
      />

      {/* 2. Soft Light Escaping Around Edges (Inside border highlight) */}
      <div
        className={`absolute inset-0 z-0 border border-transparent rounded-2xl pointer-events-none transition-all duration-500 ${
          isHovered
            ? isPlayer
              ? "border-cyan-500/35 shadow-[inset_0_0_15px_rgba(103,232,249,0.2)]"
              : "border-purple-500/35 shadow-[inset_0_0_15px_rgba(168,85,247,0.2)]"
            : "border-stone-800/20"
        }`}
      />

      {/* 3. Stone Door Panels (Simulating heavy medieval stone door slabs) */}
      <div className="absolute inset-2 z-0 border border-stone-800/40 rounded-xl overflow-hidden pointer-events-none bg-[#090911]/50">
        {/* Horizontal stone joint lines */}
        <div className="absolute top-1/4 inset-x-0 h-[1px] bg-stone-900/60" />
        <div className="absolute top-2/4 inset-x-0 h-[1px] bg-stone-900/60" />
        <div className="absolute top-3/4 inset-x-0 h-[1px] bg-stone-900/60" />
        {/* Vertical center pillar divider */}
        <div className="absolute inset-y-0 left-1/2 w-[1px] bg-stone-900/60" />
      </div>

      {/* 4. Top section: Runes container */}
      <div className="relative z-10 w-full flex flex-col items-center pt-8">
        <div
          className={`relative p-5 rounded-full bg-stone-950/60 border border-stone-800/60 flex items-center justify-center transition-all duration-500 ${
            isHovered
              ? isPlayer
                ? "border-cyan-500/40 bg-stone-950/80 shadow-[0_0_20px_rgba(103,232,249,0.15)]"
                : "border-purple-500/40 bg-stone-950/80 shadow-[0_0_20px_rgba(168,85,247,0.15)]"
              : ""
          }`}
        >
          {/* Ancient Runes display */}
          {runes}
          
          {/* Subtle magical sparks leaking from the rune circle (Hover effect) */}
          {isHovered && (
            <motion.div
              className={`absolute inset-0 rounded-full border border-dashed ${
                isPlayer ? "border-cyan-400/40" : "border-purple-400/40"
              }`}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>
      </div>

      {/* 5. Bottom section: Text content */}
      <div className="relative z-10 w-full text-center pb-6">
        {/* Door Title */}
        <h3
          className="text-xl sm:text-2xl font-bold tracking-[0.25em] mb-2 uppercase transition-colors duration-500"
          style={{
            fontFamily: "var(--font-cinzel), serif",
            color: isHovered 
              ? isPlayer ? "#67e8f9" : "#c084fc"
              : "#b4b4c4",
            textShadow: isHovered
              ? isPlayer 
                ? "0 0 15px rgba(103, 232, 249, 0.4)" 
                : "0 0 15px rgba(168, 85, 247, 0.4)"
              : "none",
          }}
        >
          {title}
        </h3>
        
        {/* Door Subtitle */}
        <p className="text-xs text-[#8c8c9e] group-hover:text-stone-300 font-sans tracking-wide leading-relaxed max-w-[200px] mx-auto transition-colors duration-300">
          {subtitle}
        </p>
      </div>

      {/* 6. Click Portal Activation Sequence Cover */}
      {isClicked && (
        <motion.div
          className={`absolute inset-0 z-50 flex items-center justify-center`}
          style={{
            backgroundColor: isPlayer ? "#040910" : "#080410",
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className={`w-20 h-20 rounded-full border-2 ${
              isPlayer ? "border-cyan-500" : "border-purple-500"
            }`}
            initial={{ scale: 0.5, opacity: 1 }}
            animate={{ scale: 8, opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </motion.div>
      )}
    </motion.div>
  );
}
