"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LoadingParticles } from "./LoadingParticles";
import { LoadingLogo } from "./LoadingLogo";
import { LoadingTitle } from "./LoadingTitle";
import { LoadingSubtitle } from "./LoadingSubtitle";
import { BeginJourneyButton } from "./BeginJourneyButton";
import { LoadingPortal } from "./LoadingPortal";

export function LoadingScreen() {
  const router = useRouter();
  const [isExiting, setIsExiting] = useState(false);

  const handleStart = () => {
    if (isExiting) return;
    setIsExiting(true);
  };

  const handlePortalComplete = () => {
    router.push("/login");
  };

  return (
    <div className="relative w-full min-h-dvh flex flex-col items-center justify-center overflow-hidden bg-[#020205] text-[#e8e8f0]">
      {/* Background vignette & shadows */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(91, 33, 182, 0.05) 0%, transparent 80%)",
          boxShadow: "inset 0 0 100px 30px rgba(0,0,0,0.9)",
        }}
      />

      {/* Floating particles */}
      <LoadingParticles count={35} />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 py-10 w-full max-w-2xl select-none">
        <LoadingLogo />
        <LoadingTitle />
        <LoadingSubtitle />
        <BeginJourneyButton onClick={handleStart} />
      </div>

      {/* Cinematic loading portal sequence overlay */}
      {isExiting && <LoadingPortal onComplete={handlePortalComplete} />}
    </div>
  );
}
