"use client";

import { motion } from "framer-motion";
import { Puzzle } from "lucide-react";

const ORBIT_PIECES = 6;
const ORBIT_RADIUS = 100;

const pieces = Array.from({ length: ORBIT_PIECES }, (_, index) => ({
  id: index,
  angle: (360 / ORBIT_PIECES) * index,
  size: index % 2 === 0 ? 22 : 18,
  color: index % 3 === 0 ? "#a855f7" : index % 3 === 1 ? "#3b82f6" : "#22d3ee",
}));

export function RotatingPuzzlePieces() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
      <motion.div
        className="relative h-0 w-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
      >
        {pieces.map((piece) => {
          const radians = (piece.angle * Math.PI) / 180;
          const x = Math.cos(radians) * ORBIT_RADIUS;
          const y = Math.sin(radians) * ORBIT_RADIUS;

          return (
            <motion.div
              key={piece.id}
              className="absolute flex items-center justify-center"
              style={{
                left: x,
                top: y,
                translateX: "-50%",
                translateY: "-50%",
              }}
              animate={{
                rotate: -360,
                opacity: [0.5, 1, 0.5],
                scale: [0.9, 1.1, 0.9],
              }}
              transition={{
                rotate: { duration: 12, repeat: Infinity, ease: "linear" },
                opacity: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: piece.id * 0.2 },
                scale: { duration: 2, repeat: Infinity, ease: "easeInOut", delay: piece.id * 0.15 },
              }}
            >
              <Puzzle
                size={piece.size}
                color={piece.color}
                fill={`${piece.color}33`}
                strokeWidth={1.75}
                style={{
                  filter: `drop-shadow(0 0 8px ${piece.color})`,
                }}
              />
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
