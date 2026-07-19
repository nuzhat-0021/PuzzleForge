"use client";

import { useCallback, useEffect, useRef, useState } from "react";

interface ParallaxOffset {
  /** Normalised X offset: −1 (left) → 0 (centre) → 1 (right) */
  x: number;
  /** Normalised Y offset: −1 (top) → 0 (centre) → 1 (bottom) */
  y: number;
}

/**
 * Tracks mouse position relative to the viewport centre and returns
 * smooth normalised offsets (−1 → 1) for parallax layers.
 *
 * Uses `requestAnimationFrame` + lerp for buttery-smooth interpolation
 * so layers don't jitter when the mouse moves fast.
 *
 * @param smoothing  Lerp factor per frame — lower = smoother / laggier (default 0.08)
 */
export function useMouseParallax(smoothing = 0.08): ParallaxOffset {
  const [offset, setOffset] = useState<ParallaxOffset>({ x: 0, y: 0 });
  const target = useRef<ParallaxOffset>({ x: 0, y: 0 });
  const current = useRef<ParallaxOffset>({ x: 0, y: 0 });
  const rafId = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    target.current = { x: nx, y: ny };
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    function tick() {
      const cx = current.current.x;
      const cy = current.current.y;
      const tx = target.current.x;
      const ty = target.current.y;

      const nextX = cx + (tx - cx) * smoothing;
      const nextY = cy + (ty - cy) * smoothing;

      // Only update state when the delta is perceptible (avoids wasteful re-renders)
      if (Math.abs(nextX - cx) > 0.0005 || Math.abs(nextY - cy) > 0.0005) {
        current.current = { x: nextX, y: nextY };
        setOffset({ x: nextX, y: nextY });
      }

      rafId.current = requestAnimationFrame(tick);
    }

    rafId.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleMouseMove, smoothing]);

  return offset;
}
