"use client";

import React from "react";

interface AvatarArtworkProps {
  imageSrc?: string;
  fallback: React.ReactNode;
  title: string;
}

export function AvatarArtwork({ imageSrc, fallback, title }: AvatarArtworkProps) {
  if (imageSrc) {
    return (
      <div className="relative w-full h-full flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-500">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-contain filter drop-shadow-[0_14px_28px_rgba(0,0,0,0.85)]"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full flex items-center justify-center p-2 group-hover:scale-105 transition-transform duration-500">
      {fallback}
    </div>
  );
}
