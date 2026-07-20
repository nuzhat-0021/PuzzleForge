"use client";

import { RealmCard } from "./RealmCard";

/* ------------------------------------------------------------------ */
/*  Realm SVG Icons                                                    */
/* ------------------------------------------------------------------ */

function CastleIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="drop-shadow-[0_0_8px_rgba(96,165,250,0.35)]">
      {/* Towers */}
      <rect x="8" y="20" width="12" height="44" rx="1" stroke="#60a5fa" strokeWidth="1.5" fill="rgba(96,165,250,0.06)" />
      <rect x="60" y="20" width="12" height="44" rx="1" stroke="#60a5fa" strokeWidth="1.5" fill="rgba(96,165,250,0.06)" />
      {/* Battlements */}
      <rect x="6" y="16" width="4" height="6" rx="0.5" stroke="#60a5fa" strokeWidth="1" />
      <rect x="12" y="16" width="4" height="6" rx="0.5" stroke="#60a5fa" strokeWidth="1" />
      <rect x="18" y="16" width="4" height="6" rx="0.5" stroke="#60a5fa" strokeWidth="1" />
      <rect x="58" y="16" width="4" height="6" rx="0.5" stroke="#60a5fa" strokeWidth="1" />
      <rect x="64" y="16" width="4" height="6" rx="0.5" stroke="#60a5fa" strokeWidth="1" />
      <rect x="70" y="16" width="4" height="6" rx="0.5" stroke="#60a5fa" strokeWidth="1" />
      {/* Main wall */}
      <rect x="20" y="32" width="40" height="32" rx="1" stroke="#60a5fa" strokeWidth="1.5" fill="rgba(96,165,250,0.04)" />
      {/* Gate arch */}
      <path d="M32 64 V50 C32 44 48 44 48 50 V64" stroke="#60a5fa" strokeWidth="1.5" />
      {/* Window */}
      <circle cx="40" cy="40" r="3" stroke="#60a5fa" strokeWidth="1" />
    </svg>
  );
}

function ForestIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="drop-shadow-[0_0_8px_rgba(52,211,153,0.35)]">
      {/* Main tree canopy */}
      <path d="M40 8 L58 32 H50 L62 50 H48 L56 64 H24 L32 50 H18 L30 32 H22 Z" stroke="#34d399" strokeWidth="1.5" fill="rgba(52,211,153,0.06)" strokeLinejoin="round" />
      {/* Trunk */}
      <rect x="36" y="64" width="8" height="10" rx="1" stroke="#34d399" strokeWidth="1.5" fill="rgba(52,211,153,0.08)" />
      {/* Magical sparkles */}
      <circle cx="34" cy="28" r="1.5" fill="#34d399" opacity="0.7" />
      <circle cx="48" cy="38" r="1" fill="#34d399" opacity="0.5" />
      <circle cx="30" cy="46" r="1.2" fill="#34d399" opacity="0.6" />
      <circle cx="52" cy="52" r="0.8" fill="#34d399" opacity="0.4" />
    </svg>
  );
}

function ManorIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="drop-shadow-[0_0_8px_rgba(167,139,250,0.35)]">
      {/* Roof */}
      <path d="M10 36 L40 12 L70 36" stroke="#a78bfa" strokeWidth="1.5" fill="rgba(167,139,250,0.04)" strokeLinejoin="round" />
      {/* Body */}
      <rect x="14" y="36" width="52" height="32" rx="1" stroke="#a78bfa" strokeWidth="1.5" fill="rgba(167,139,250,0.04)" />
      {/* Door */}
      <path d="M34 68 V52 C34 48 46 48 46 52 V68" stroke="#a78bfa" strokeWidth="1.5" />
      {/* Left window */}
      <rect x="20" y="42" width="8" height="10" rx="0.5" stroke="#a78bfa" strokeWidth="1" />
      <line x1="24" y1="42" x2="24" y2="52" stroke="#a78bfa" strokeWidth="0.5" />
      <line x1="20" y1="47" x2="28" y2="47" stroke="#a78bfa" strokeWidth="0.5" />
      {/* Right window */}
      <rect x="52" y="42" width="8" height="10" rx="0.5" stroke="#a78bfa" strokeWidth="1" />
      <line x1="56" y1="42" x2="56" y2="52" stroke="#a78bfa" strokeWidth="0.5" />
      <line x1="52" y1="47" x2="60" y2="47" stroke="#a78bfa" strokeWidth="0.5" />
      {/* Chimney */}
      <rect x="54" y="18" width="6" height="18" rx="0.5" stroke="#a78bfa" strokeWidth="1" />
    </svg>
  );
}

function FactoryIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="drop-shadow-[0_0_8px_rgba(251,191,36,0.35)]">
      {/* Large gear */}
      <circle cx="32" cy="38" r="16" stroke="#fbbf24" strokeWidth="1.5" fill="rgba(251,191,36,0.04)" />
      <circle cx="32" cy="38" r="10" stroke="#fbbf24" strokeWidth="1" />
      <circle cx="32" cy="38" r="3" fill="#fbbf24" opacity="0.3" />
      {/* Gear teeth on large */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 32 + Math.cos(rad) * 14;
        const y1 = 38 + Math.sin(rad) * 14;
        const x2 = 32 + Math.cos(rad) * 18;
        const y2 = 38 + Math.sin(rad) * 18;
        return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fbbf24" strokeWidth="2.5" strokeLinecap="round" />;
      })}
      {/* Small gear */}
      <circle cx="56" cy="52" r="10" stroke="#fbbf24" strokeWidth="1.5" fill="rgba(251,191,36,0.04)" />
      <circle cx="56" cy="52" r="6" stroke="#fbbf24" strokeWidth="1" />
      <circle cx="56" cy="52" r="2" fill="#fbbf24" opacity="0.3" />
      {/* Gear teeth on small */}
      {[0, 60, 120, 180, 240, 300].map((angle) => {
        const rad = (angle * Math.PI) / 180;
        const x1 = 56 + Math.cos(rad) * 9;
        const y1 = 52 + Math.sin(rad) * 9;
        const x2 = 56 + Math.cos(rad) * 12;
        const y2 = 52 + Math.sin(rad) * 12;
        return <line key={angle} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />;
      })}
    </svg>
  );
}

function DragonIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="drop-shadow-[0_0_8px_rgba(248,113,113,0.35)]">
      {/* Cave opening */}
      <path d="M8 68 C8 68 20 28 40 24 C60 28 72 68 72 68" stroke="#f87171" strokeWidth="1.5" fill="rgba(248,113,113,0.04)" strokeLinejoin="round" />
      {/* Inner cave shadow */}
      <path d="M18 68 C18 68 28 42 40 40 C52 42 62 68 62 68" stroke="#f87171" strokeWidth="1" opacity="0.4" />
      {/* Flame — left tongues */}
      <path d="M30 56 C28 48 32 42 34 38 C32 44 36 48 34 56" stroke="#f87171" strokeWidth="1.5" fill="rgba(248,113,113,0.15)" />
      {/* Flame — center */}
      <path d="M38 58 C36 46 40 36 42 30 C40 38 44 46 42 58" stroke="#f87171" strokeWidth="1.5" fill="rgba(248,113,113,0.2)" />
      {/* Flame — right tongues */}
      <path d="M46 56 C48 48 44 42 46 38 C48 44 44 48 46 56" stroke="#f87171" strokeWidth="1.5" fill="rgba(248,113,113,0.15)" />
      {/* Dragon eyes */}
      <circle cx="34" cy="50" r="1.8" fill="#f87171" opacity="0.9" />
      <circle cx="46" cy="50" r="1.8" fill="#f87171" opacity="0.9" />
    </svg>
  );
}

function CosmicIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 80 80" fill="none" className="drop-shadow-[0_0_8px_rgba(192,132,252,0.35)]">
      {/* Outer orbital ring */}
      <ellipse cx="40" cy="40" rx="30" ry="12" stroke="#c084fc" strokeWidth="1.2" transform="rotate(-25 40 40)" opacity="0.6" />
      {/* Inner orbital ring */}
      <ellipse cx="40" cy="40" rx="24" ry="10" stroke="#c084fc" strokeWidth="1" transform="rotate(35 40 40)" opacity="0.5" />
      {/* Core sphere */}
      <circle cx="40" cy="40" r="10" stroke="#c084fc" strokeWidth="1.5" fill="rgba(192,132,252,0.08)" />
      <circle cx="40" cy="40" r="4" fill="#c084fc" opacity="0.25" />
      {/* Orbiting bodies */}
      <circle cx="62" cy="28" r="2.5" fill="#c084fc" opacity="0.7" />
      <circle cx="18" cy="52" r="2" fill="#c084fc" opacity="0.5" />
      <circle cx="50" cy="56" r="1.5" fill="#c084fc" opacity="0.4" />
      {/* Constellation dots */}
      <circle cx="22" cy="20" r="1" fill="#c084fc" opacity="0.3" />
      <circle cx="60" cy="62" r="0.8" fill="#c084fc" opacity="0.25" />
      <circle cx="14" cy="38" r="0.8" fill="#c084fc" opacity="0.2" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Realm data                                                         */
/* ------------------------------------------------------------------ */

const REALMS = [
  {
    title: "Forgotten Castle",
    description: "Ancient halls hiding cursed secrets and forgotten kings.",
    accentColor: "#60a5fa",
    icon: <CastleIcon />,
  },
  {
    title: "Enchanted Forest",
    description: "A magical woodland filled with hidden temples and enchanted creatures.",
    accentColor: "#34d399",
    icon: <ForestIcon />,
  },
  {
    title: "Haunted Manor",
    description: "A mysterious abandoned mansion where every room tells a story.",
    accentColor: "#a78bfa",
    icon: <ManorIcon />,
  },
  {
    title: "Steampunk Factory",
    description: "Mechanical puzzles powered by gears, steam and forgotten inventions.",
    accentColor: "#fbbf24",
    icon: <FactoryIcon />,
  },
  {
    title: "Dragon Cavern",
    description: "Ancient caves protected by legendary dragons.",
    accentColor: "#f87171",
    icon: <DragonIcon />,
  },
  {
    title: "Cosmic Temple",
    description: "A celestial sanctuary where space and time become puzzles.",
    accentColor: "#c084fc",
    icon: <CosmicIcon />,
  },
];

/* ------------------------------------------------------------------ */
/*  Grid                                                               */
/* ------------------------------------------------------------------ */

interface RealmGridProps {
  targetPath?: string;
  role?: "player" | "creator";
}

export function RealmGrid({ targetPath = "/player/avatar", role = "player" }: RealmGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7 w-full max-w-5xl mx-auto px-4">
      {REALMS.map((realm, i) => (
        <RealmCard
          key={realm.title}
          title={realm.title}
          description={realm.description}
          icon={realm.icon}
          accentColor={realm.accentColor}
          delay={i * 0.12}
          targetPath={targetPath}
          role={role}
        />
      ))}
    </div>
  );
}
