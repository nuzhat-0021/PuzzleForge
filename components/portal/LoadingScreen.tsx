"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { AnimatedLogo } from "@/components/portal/AnimatedLogo";
import { LOADING_TIPS, PORTAL_LOADING_DURATION_MS } from "@/components/portal/constants";
import { LoadingProgressBar } from "@/components/portal/LoadingProgressBar";
import { LoadingTip } from "@/components/portal/LoadingTip";
import { RotatingPuzzlePieces } from "@/components/portal/RotatingPuzzlePieces";

interface LoadingScreenProps {
  isActive: boolean;
  onComplete: () => void;
}

function pickRandomTip(exclude?: string) {
  const available = exclude
    ? LOADING_TIPS.filter((tip) => tip !== exclude)
    : LOADING_TIPS;
  return available[Math.floor(Math.random() * available.length)];
}

export function LoadingScreen({ isActive, onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [tip, setTip] = useState<string>(LOADING_TIPS[0]);
  const completedRef = useRef(false);

  const handleComplete = useCallback(() => {
    if (completedRef.current) return;
    completedRef.current = true;
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!isActive) {
      const frame = requestAnimationFrame(() => {
        setProgress(0);
        setTip(LOADING_TIPS[0]);
      });
      completedRef.current = false;
      return () => cancelAnimationFrame(frame);
    }

    const startTime = performance.now();
    let animationFrame = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const nextProgress = Math.min(100, (elapsed / PORTAL_LOADING_DURATION_MS) * 100);
      setProgress(nextProgress);

      if (nextProgress < 100) {
        animationFrame = requestAnimationFrame(tick);
      } else {
        handleComplete();
      }
    };

    animationFrame = requestAnimationFrame(tick);

    const tipInterval = setInterval(() => {
      setTip((current) => pickRandomTip(current));
    }, 1200);

    return () => {
      cancelAnimationFrame(animationFrame);
      clearInterval(tipInterval);
    };
  }, [isActive, handleComplete]);

  return (
    <motion.div
      className="relative flex flex-col items-center justify-center px-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
    >
      <div className="relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
        <RotatingPuzzlePieces />
        <AnimatedLogo />
      </div>

      <div className="mt-10 flex w-full flex-col items-center gap-5">
        <LoadingProgressBar progress={progress} />
        <LoadingTip tip={tip} />
      </div>
    </motion.div>
  );
}
