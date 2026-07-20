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

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

interface RealmCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  accentColor: string;   // hex like "#60a5fa"
  delay?: number;        // stagger index (seconds)
  targetPath?: string;   // route destination on click
  role?: "player" | "creator";
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

/** Pre-generate particle offsets once per card instance. */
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

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export function RealmCard({
  title,
  description,
  icon,
  accentColor,
  delay = 0,
  targetPath = "/player/avatar",
  role = "player",
}: RealmCardProps) {
  const router = useRouter();
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const sparks = useMemo(makeSparkSeeds, []);

  /* ---------- 3-D tilt via motion values + springs ---------- */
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
      localStorage.setItem("selectedRealm", title);
    }
    setTimeout(() => router.push(targetPath), 600);
  };

  /* ---------- Derived colour helpers ---------- */
  const glowSoft = `${accentColor}26`;   // ~15 % alpha
  const glowMed  = `${accentColor}60`;   // ~38 % alpha
  const glowFull = `${accentColor}cc`;   // ~80 % alpha

  return (
    <motion.div
      ref={cardRef}
      role="button"
      tabIndex={0}
      aria-label={`Select ${title} realm`}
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
      /* --- entrance --- */
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.9,
        ease: [0.22, 1, 0.36, 1],
        delay: 0.4 + delay,
      }}
      /* --- hover lift --- */
      whileHover={{ y: -8, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      /* --- 3-D tilt --- */
      style={{
        perspective: 1000,
        rotateX,
        rotateY,
        transformStyle: "preserve-3d" as const,
      }}
      className="relative w-full aspect-[3/4] rounded-xl border border-stone-800/70
                 bg-gradient-to-b from-[#0a0a14] to-[#050509]
                 flex flex-col overflow-hidden group select-none cursor-pointer
                 transition-shadow duration-500 outline-none
                 focus-visible:ring-2 focus-visible:ring-neon-cyan/40"
    >
      {/* ---- radial back-glow ---- */}
      <div
        className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-700 opacity-0 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 38%, ${glowMed} 0%, transparent 68%)`,
        }}
      />

      {/* ---- glowing border on hover ---- */}
      <div
        className="absolute inset-0 z-0 rounded-xl pointer-events-none transition-all duration-500 border border-transparent group-hover:border-opacity-40"
        style={{
          borderColor: hovered ? glowMed : "transparent",
          boxShadow: hovered ? `0 0 32px ${glowSoft}, inset 0 0 12px ${glowSoft}` : "none",
        }}
      />

      {/* ---- decorative corner brackets ---- */}
      {[
        "top-2 left-2 border-t border-l rounded-tl-sm",
        "top-2 right-2 border-t border-r rounded-tr-sm",
        "bottom-2 left-2 border-b border-l rounded-bl-sm",
        "bottom-2 right-2 border-b border-r rounded-br-sm",
      ].map((pos) => (
        <div
          key={pos}
          className={`absolute w-2.5 h-2.5 pointer-events-none z-10 transition-colors duration-500 ${pos}`}
          style={{ borderColor: hovered ? `${accentColor}55` : "rgba(68,64,60,0.25)" }}
        />
      ))}

      {/* ---- artwork panel ---- */}
      <div
        className="relative z-10 mx-4 mt-4 aspect-[16/10] rounded-lg bg-[#030308]/70
                   border border-stone-800/40 flex items-center justify-center
                   overflow-hidden transition-all duration-500
                   group-hover:border-stone-700/60"
        style={{ transform: "translateZ(18px)" }}
      >
        <div className="transition-transform duration-500 group-hover:scale-110">
          {icon}
        </div>
        {/* bottom fade inside artwork */}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#030308]/60 to-transparent pointer-events-none" />
      </div>

      {/* ---- text section ---- */}
      <div
        className="relative z-10 flex-1 flex flex-col justify-end px-5 pb-5 mt-3"
        style={{ transform: "translateZ(12px)" }}
      >
        <h3
          className="text-base sm:text-lg font-bold tracking-[0.18em] uppercase mb-1.5 transition-all duration-500"
          style={{
            fontFamily: "var(--font-cinzel), serif",
            color: hovered ? accentColor : "#b4b4c4",
            textShadow: hovered ? `0 0 14px ${glowSoft}` : "none",
          }}
        >
          {title}
        </h3>
        <p className="text-[11px] sm:text-xs leading-relaxed tracking-wide text-[#787890] group-hover:text-stone-400 transition-colors duration-300">
          {description}
        </p>
      </div>

      {/* ---- hover spark particles ---- */}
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
                animate={{ opacity: [0, 0.8, 0], y: s.drift }}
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

      {/* ---- click pulse overlay ---- */}
      <AnimatePresence>
        {clicked && (
          <motion.div
            className="absolute inset-0 z-30 flex items-center justify-center bg-[#030308]/90"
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
