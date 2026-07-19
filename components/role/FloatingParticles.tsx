"use client";

import { useMemo, useState, useEffect } from "react";

interface Particle {
  id: number;
  type: "dust" | "magic";
  left: string;
  top: string;
  size: number;
  opacity: number;
  color: string;
  duration: number;
  delay: number;
  driftY: number;
  swayX: number;
  glow?: string;
}

function generateParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  
  // Generate ambient dust particles (slow, white/gold/grey, very subtle)
  const dustCount = Math.floor(count * 0.6);
  for (let i = 0; i < dustCount; i++) {
    const opacity = 0.05 + Math.random() * 0.15;
    const isGold = Math.random() > 0.6;
    const color = isGold 
      ? `rgba(217, 119, 6, ${opacity})` // gold
      : `rgba(232, 232, 240, ${opacity})`; // soft grey-white
    
    particles.push({
      id: i,
      type: "dust",
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 1.0 + Math.random() * 2.0,
      opacity,
      color,
      duration: 25 + Math.random() * 35,
      delay: Math.random() * -30,
      driftY: -(20 + Math.random() * 40),
      swayX: 5 + Math.random() * 12,
    });
  }

  // Generate magical glowing particles (faster, cyan/purple, pulsing)
  const magicCount = count - dustCount;
  const magicColors = [
    "rgba(103, 232, 249, VAR)", // cyan
    "rgba(168, 85, 247, VAR)", // purple
    "rgba(56, 189, 248, VAR)",  // blue
  ];

  for (let i = 0; i < magicCount; i++) {
    const opacity = 0.15 + Math.random() * 0.35;
    const colorTemplate = magicColors[Math.floor(Math.random() * magicColors.length)];
    const color = colorTemplate.replace("VAR", String(opacity));
    const size = 1.8 + Math.random() * 3.2;
    const glowColor = colorTemplate.replace("VAR", "0.4");

    particles.push({
      id: dustCount + i,
      type: "magic",
      left: `${10 + Math.random() * 80}%`, // concentrate more near the center doors
      top: `${30 + Math.random() * 70}%`,
      size,
      opacity,
      color,
      duration: 12 + Math.random() * 15,
      delay: Math.random() * -20,
      driftY: -(80 + Math.random() * 120),
      swayX: 15 + Math.random() * 25,
      glow: glowColor,
    });
  }

  return particles;
}

export function FloatingParticles({ count = 40 }: { count?: number }) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    let active = true;
    const frame = requestAnimationFrame(() => {
      if (active) {
        setIsMounted(true);
      }
    });
    return () => {
      active = false;
      cancelAnimationFrame(frame);
    };
  }, []);

  const particles = useMemo(() => {
    if (!isMounted) return [];
    return generateParticles(count);
  }, [isMounted, count]);

  if (!isMounted) {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10" aria-hidden />
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10" aria-hidden>
      {/* CSS Styles for floating animations */}
      <style jsx global>{`
        @keyframes float-particle {
          0% {
            transform: translate3d(0, 0, 0);
          }
          50% {
            transform: translate3d(var(--sway-x-val), var(--drift-y-val), 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        .animate-float-particle {
          animation: float-particle var(--duration-val) ease-in-out var(--delay-val) infinite;
        }
      `}</style>
      
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-float-particle"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: p.type === "magic" && p.glow
              ? `0 0 ${p.size * 2.5}px ${p.glow}, 0 0 ${p.size * 5}px ${p.glow}`
              : "none",
            opacity: p.opacity,
            "--drift-y-val": `${p.driftY}px`,
            "--sway-x-val": `${p.swayX}px`,
            "--duration-val": `${p.duration}s`,
            "--delay-val": `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}
