"use client";

import { useMemo, useState, useEffect } from "react";

const COLORS = [
  "rgba(168, 85, 247, VAR)",  // neon purple
  "rgba(56, 189, 248, VAR)",  // neon blue
  "rgba(103, 232, 249, VAR)", // neon cyan
];

interface Particle {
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

function generateParticles(count: number): Particle[] {
  const particles: Particle[] = [];
  for (let i = 0; i < count; i++) {
    const opacity = 0.15 + Math.random() * 0.3;
    const colorTemplate = COLORS[Math.floor(Math.random() * COLORS.length)];
    particles.push({
      id: i,
      left: `${Math.random() * 100}%`,
      top: `${Math.random() * 100}%`,
      size: 1.5 + Math.random() * 2.5,
      opacity,
      color: colorTemplate.replace("VAR", String(opacity)),
      duration: 15 + Math.random() * 20,
      delay: Math.random() * -25,
      driftY: -(30 + Math.random() * 60),
      swayX: 8 + Math.random() * 18,
    });
  }
  return particles;
}

export function LoadingParticles({ count = 30 }: { count?: number }) {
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
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden />
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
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
  );
}
