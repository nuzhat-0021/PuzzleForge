"use client";

import { useEffect, useMemo, useRef } from "react";
import { motion, useAnimation } from "framer-motion";

interface LoadingPortalProps {
  onComplete: () => void;
}

const PARTICLE_COLORS = [
  "rgba(56, 189, 248, VAR)",  // neon blue
  "rgba(103, 232, 249, VAR)", // neon cyan
  "rgba(14, 165, 233, VAR)",  // sky blue
];

interface BlueParticle {
  id: number;
  left: string;
  top: string;
  size: number;
  opacity: number;
  color: string;
  duration: number;
  delay: number;
  driftY: number;
  swayX: number;
}

function makeBlueParticles(count: number): BlueParticle[] {
  const list: BlueParticle[] = [];
  for (let i = 0; i < count; i++) {
    const opacity = 0.25 + Math.random() * 0.45;
    const colorTemplate = PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)];
    list.push({
      id: i,
      left: `${15 + Math.random() * 70}%`,
      top: `${30 + Math.random() * 60}%`,
      size: 2 + Math.random() * 3,
      opacity,
      color: colorTemplate.replace("VAR", String(opacity)),
      duration: 10 + Math.random() * 10,
      delay: Math.random() * -15,
      driftY: -(50 + Math.random() * 70),
      swayX: 12 + Math.random() * 20,
    });
  }
  return list;
}

export function LoadingPortal({ onComplete }: LoadingPortalProps) {
  const isActiveRef = useRef(false);
  const controls = useAnimation();
  const leftDoorControls = useAnimation();
  const rightDoorControls = useAnimation();
  const runesControls = useAnimation();
  const lightControls = useAnimation();
  const fogControls = useAnimation();
  const screenFadeControls = useAnimation();

  const particles = useMemo(() => makeBlueParticles(30), []);

  useEffect(() => {
    isActiveRef.current = true;

    return () => {
      isActiveRef.current = false;
      controls.stop();
      leftDoorControls.stop();
      rightDoorControls.stop();
      runesControls.stop();
      lightControls.stop();
      fogControls.stop();
      screenFadeControls.stop();
    };
  }, [controls, leftDoorControls, rightDoorControls, runesControls, lightControls, fogControls, screenFadeControls]);

  useEffect(() => {
    let cancelled = false;

    async function sequence() {
      if (cancelled || !isActiveRef.current) return;

      await Promise.all([
        controls.start({
          opacity: 1,
          scale: 1,
          transition: { duration: 1.5, ease: "easeOut" },
        }),
        leftDoorControls.start({
          opacity: 1,
          scale: 1,
          transition: { duration: 1.5, ease: "easeOut" },
        }),
        rightDoorControls.start({
          opacity: 1,
          scale: 1,
          transition: { duration: 1.5, ease: "easeOut" },
        }),
      ]);

      if (cancelled || !isActiveRef.current) return;

      await runesControls.start({
        pathLength: 1,
        opacity: 1,
        transition: { duration: 1.5, ease: "easeInOut" },
      });

      if (cancelled || !isActiveRef.current) return;

      await fogControls.start({
        opacity: 0.8,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" },
      });

      if (cancelled || !isActiveRef.current) return;

      await Promise.all([
        leftDoorControls.start({
          x: "-85%",
          rotateY: -45,
          transition: { duration: 1.6, ease: [0.76, 0, 0.24, 1] },
        }),
        rightDoorControls.start({
          x: "85%",
          rotateY: 45,
          transition: { duration: 1.6, ease: [0.76, 0, 0.24, 1] },
        }),
        lightControls.start({
          scale: [0.2, 1.8],
          opacity: [0, 0.9],
          transition: { duration: 1.6, ease: "easeOut" },
        }),
      ]);

      if (cancelled || !isActiveRef.current) return;

      await Promise.all([
        controls.start({
          scale: 3.2,
          y: -100,
          transition: { duration: 1.2, ease: [0.76, 0, 0.24, 1] },
        }),
        lightControls.start({
          scale: 4.5,
          opacity: 1,
          transition: { duration: 1.2, ease: "easeInOut" },
        }),
        screenFadeControls.start({
          opacity: 1,
          transition: { duration: 1.0, ease: "easeInOut", delay: 0.2 },
        }),
      ]);

      if (cancelled || !isActiveRef.current) return;

      onComplete();
    }

    sequence();

    return () => {
      cancelled = true;
    };
  }, [
    controls,
    leftDoorControls,
    rightDoorControls,
    runesControls,
    lightControls,
    fogControls,
    screenFadeControls,
    onComplete,
  ]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden select-none pointer-events-auto"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      <motion.div
        className="relative w-[340px] h-[480px] sm:w-[460px] sm:h-[600px] flex items-center justify-center"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={controls}
        style={{ perspective: 1200 }}
      >
        <div
          className="absolute inset-0 rounded-t-[230px] rounded-b-xl border border-white/5 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at 50% 30%, rgba(17,17,28,0.5) 0%, rgba(7,7,12,0.9) 100%)",
            boxShadow: "0 0 50px rgba(0,0,0,0.9)",
          }}
        />

        <motion.div
          className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full mix-blend-screen pointer-events-none z-10"
          initial={{ scale: 0, opacity: 0 }}
          animate={lightControls}
          style={{
            background: "radial-gradient(circle, rgba(103,232,249,0.95) 0%, rgba(56,189,248,0.5) 45%, rgba(91,33,182,0.15) 70%, transparent 100%)",
            filter: "blur(12px)",
          }}
        />

        <div className="absolute inset-0 overflow-hidden rounded-t-[230px] rounded-b-xl z-20 pointer-events-none">
          {particles.map((p) => (
            <div
              key={p.id}
              className="absolute rounded-full"
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                backgroundColor: p.color,
                boxShadow: `0 0 ${p.size * 2}px ${p.color}, 0 0 ${p.size * 4}px ${p.color}`,
                opacity: p.opacity,
                animation: `float ${p.duration}s ease-in-out ${p.delay}s infinite`,
                "--drift-y": `${p.driftY}px`,
                "--sway-x": `${p.swayX}px`,
                "--particle-opacity": String(p.opacity),
              } as React.CSSProperties}
            />
          ))}
        </div>

        <div className="relative flex w-[86%] h-[88%] z-30 justify-between overflow-visible">
          <motion.div
            className="w-[49%] h-full rounded-tl-[200px] border border-stone-800/40 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, x: "0%", rotateY: 0 }}
            animate={leftDoorControls}
            style={{
              background: "linear-gradient(180deg, #10101c 0%, #08080f 100%)",
              transformOrigin: "left center",
              boxShadow: "-10px 0 20px rgba(0,0,0,0.5)",
            }}
          >
            <div className="absolute inset-0 bg-stone-950/20 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(45deg, transparent, transparent 15px, rgba(0,0,0,0.5) 15px, rgba(0,0,0,0.5) 16px)" }} />
            <svg className="absolute inset-0 w-full h-full p-6 text-neon-cyan/80" fill="none" viewBox="0 0 100 300">
              <motion.path
                d="M80 40 C60 60, 60 100, 80 120 M80 160 C60 180, 60 220, 80 240 M40 80 L40 200"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={runesControls}
                style={{ filter: "drop-shadow(0 0 6px #22d3ee)" }}
              />
            </svg>
          </motion.div>

          <motion.div
            className="w-[49%] h-full rounded-tr-[200px] border border-stone-800/40 relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95, x: "0%", rotateY: 0 }}
            animate={rightDoorControls}
            style={{
              background: "linear-gradient(180deg, #10101c 0%, #08080f 100%)",
              transformOrigin: "right center",
              boxShadow: "10px 0 20px rgba(0,0,0,0.5)",
            }}
          >
            <div className="absolute inset-0 bg-stone-950/20 opacity-30" style={{ backgroundImage: "repeating-linear-gradient(-45deg, transparent, transparent 15px, rgba(0,0,0,0.5) 15px, rgba(0,0,0,0.5) 16px)" }} />
            <svg className="absolute inset-0 w-full h-full p-6 text-neon-cyan/80 animate-pulse" fill="none" viewBox="0 0 100 300">
              <motion.path
                d="M20 40 C40 60, 40 100, 20 120 M20 160 C40 180, 40 220, 20 240 M60 80 L60 200"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={runesControls}
                style={{ filter: "drop-shadow(0 0 6px #22d3ee)" }}
              />
            </svg>
          </motion.div>
        </div>

        <motion.div
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-40"
          initial={{ opacity: 0, y: 15 }}
          animate={fogControls}
          style={{
            background: "linear-gradient(to top, rgba(2,2,5,0.95) 0%, rgba(103,232,249,0.08) 50%, transparent 100%)",
            filter: "blur(6px)",
          }}
        />

        <div className="absolute inset-0 rounded-t-[230px] rounded-b-xl shadow-[inset_0_0_40px_rgba(0,0,0,0.85)] z-40 pointer-events-none border border-stone-900/30" />
      </motion.div>

      <motion.div
        className="fixed inset-0 z-50 bg-[#020205] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={screenFadeControls}
      />
    </motion.div>
  );
}