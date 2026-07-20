"use client";

import { useState, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from "framer-motion";

interface AvatarCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;
  realmName: string;
  delay?: number;
  targetPath?: string;
  role?: "player" | "creator";
}

function makeSparkSeeds() {
  return Array.from({ length: 6 }, (_, i) => ({
    id: i,
    left: `${12 + i * 14}%`,
    size: 1.4 + (i % 3) * 0.8,
    drift: -(30 + (i % 4) * 12),
    loopDelay: i * 0.35,
    duration: 1.8 + (i % 3) * 0.4,
  }));
}

export function AvatarCard({
  title,
  description,
  icon,
  accentColor,
  realmName,
  delay = 0,
  targetPath = "/player/dashboard",
  role = "player",
}: AvatarCardProps) {
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const sparks = useMemo(makeSparkSeeds, []);

  /* 3D tilt effect */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [7, -7]), {
    damping: 25,
    stiffness: 200,
  });
  const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-7, 7]), {
    damping: 25,
    stiffness: 200,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || clicked) return;
    const rect = cardRef.current.getBoundingClientRect();
    mx.set((e.clientX - rect.left - rect.width / 2) / rect.width);
    my.set((e.clientY - rect.top - rect.height / 2) / rect.height);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
    setHovered(false);
  };

  const handleClick = () => {
    if (clicked) return;
    setClicked(true);

    if (typeof window !== "undefined") {
      localStorage.setItem("selectedRole", role);
      localStorage.setItem("selectedRealm", realmName);
      localStorage.setItem("selectedAvatar", title);
    }

    setTimeout(() => {
      router.push(targetPath);
    }, 600);
  };

  const glowSoft = `${accentColor}26`;
  const glowMed = `${accentColor}60`;
  const glowFull = `${accentColor}cc`;

  return (
    <motion.div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`Select ${title} Avatar`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.3 + delay,
      }}
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d" as const,
      }}
      className="relative w-full min-h-[390px] aspect-[3/4.4] rounded-xl border border-stone-700/60
                 bg-gradient-to-b from-[#0c142c] to-[#070d1d]
                 flex flex-col overflow-hidden group select-none cursor-pointer
                 transition-shadow duration-500 outline-none
                 focus-visible:ring-2 focus-visible:ring-neon-cyan/40 shadow-lg"
    >
      {/* Radial back-glow */}
      <div
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-700 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 38%, ${glowMed} 0%, transparent 68%)`,
        }}
      />

      {/* Glowing border on hover */}
      <div
        className="absolute inset-0 z-0 rounded-xl pointer-events-none transition-all duration-500 border border-transparent group-hover:border-opacity-50"
        style={{
          borderColor: hovered ? glowMed : "transparent",
          boxShadow: hovered ? `0 0 32px ${glowSoft}, inset 0 0 14px ${glowSoft}` : "none",
        }}
      />

      {/* Corner brackets */}
      {[
        "top-2 left-2 border-t border-l rounded-tl-sm",
        "top-2 right-2 border-t border-r rounded-tr-sm",
        "bottom-2 left-2 border-b border-l rounded-bl-sm",
        "bottom-2 right-2 border-b border-r rounded-br-sm",
      ].map((pos) => (
        <div
          key={pos}
          className={`absolute w-2.5 h-2.5 pointer-events-none z-10 transition-colors duration-500 ${pos}`}
          style={{ borderColor: hovered ? `${accentColor}77` : "rgba(100,116,139,0.3)" }}
        />
      ))}

      {/* Character Viewport (Occupies ~70% of Card Height - Main Attraction) */}
      <div
        className="relative z-10 mx-2.5 mt-2.5 h-[68%] sm:h-[70%] rounded-lg bg-[#040918]/90
                   border border-stone-700/60 flex items-center justify-center
                   overflow-hidden transition-all duration-500
                   group-hover:border-stone-500/80 shadow-inner"
        style={{ transform: "translateZ(18px)" }}
      >
        {/* Ambient Pedestal Glow behind character */}
        <div
          className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 opacity-75 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at 50% 68%, ${glowMed} 0%, rgba(4, 9, 24, 0.4) 68%, transparent 100%)`,
          }}
        />

        {/* Fantasy Chibi Character Artwork Container */}
        <div className="relative z-10 w-full h-full flex items-center justify-center transition-transform duration-500 group-hover:scale-105 p-0.5">
          {icon}
        </div>

        {/* Bottom pedestal shadow fade */}
        <div className="absolute inset-x-0 bottom-0 h-1/6 bg-gradient-to-t from-[#040918] to-transparent pointer-events-none z-20" />
      </div>

      {/* Character Identity & Text section */}
      <div
        className="relative z-10 flex-1 flex flex-col justify-center px-4 pb-3.5 pt-2"
        style={{ transform: "translateZ(12px)" }}
      >
        <h3
          className="text-sm sm:text-base font-bold tracking-[0.16em] uppercase mb-1 transition-all duration-500 line-clamp-1"
          style={{
            fontFamily: "var(--font-cinzel), serif",
            color: hovered ? accentColor : "#e2e8f0",
            textShadow: hovered ? `0 0 14px ${glowSoft}` : "none",
          }}
        >
          {title}
        </h3>
        <p className="text-[11px] leading-snug tracking-wide text-[#94a3b8] group-hover:text-stone-300 transition-colors duration-300 line-clamp-2">
          {description}
        </p>
      </div>

      {/* Hover spark particles */}
      <AnimatePresence>
        {hovered && !clicked && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-10">
            {sparks.map((s) => (
              <motion.div
                key={s.id}
                className="absolute rounded-full"
                style={{
                  left: s.left,
                  bottom: "8%",
                  width: s.size,
                  height: s.size,
                  backgroundColor: glowFull,
                  boxShadow: `0 0 4px ${glowMed}`,
                }}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: [0, 0.85, 0], y: s.drift }}
                exit={{ opacity: 0 }}
                transition={{
                  duration: s.duration,
                  delay: s.loopDelay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      {/* Click pulse animation */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#040816]/90"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-14 h-14 rounded-full border-2"
              style={{ borderColor: accentColor }}
              initial={{ scale: 0.4, opacity: 1 }}
              animate={{ scale: 7, opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
