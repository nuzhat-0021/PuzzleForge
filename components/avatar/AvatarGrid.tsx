"use client";

import React from "react";
import { AvatarCard } from "./AvatarCard";
import { AvatarArtwork } from "./AvatarArtwork";

/* ------------------------------------------------------------------ */
/*  Types & Interfaces                                                 */
/* ------------------------------------------------------------------ */

export interface AvatarData {
  title: string;
  description: string;
  accentColor: string;
  icon: React.ReactNode;
}

/* ================================================================== */
/*  FULL-BODY RPG CHIBI CHARACTER VECTOR FALLBACK ILLUSTRATIONS       */
/* ================================================================== */

function ChibiCharacterFallback({ color, type }: { color: string; type: string }) {
  return (
    <svg width="100%" height="100%" viewBox="0 0 160 140" fill="none" className="drop-shadow-[0_0_18px_rgba(255,255,255,0.2)]">
      {/* Magic Aura & Pedestal Platform */}
      <circle cx="80" cy="75" r="50" fill={`${color}18`} />
      <ellipse cx="80" cy="120" rx="42" ry="10" fill={`${color}35`} />

      {/* Hero Cloak / Mantle */}
      <path d="M42 55 Q20 85 36 115 H124 Q140 85 118 55 Z" fill="#0f172a" stroke={color} strokeWidth="2" />

      {/* Hero Body Armor & Outfit */}
      <path d="M52 112 C52 75 64 65 80 65 C96 65 108 75 108 112 Z" fill="#1e293b" stroke={color} strokeWidth="2.2" />

      {/* Chibi Head & Hairstyle */}
      <circle cx="80" cy="46" r="22" fill="#fed7aa" stroke={color} strokeWidth="2" />
      <path d="M58 40 Q80 20 102 40 L98 52 H62 Z" fill={color} opacity="0.9" />

      {/* Expressive Chibi Eyes */}
      <circle cx="73" cy="46" r="3.5" fill="#0f172a" />
      <circle cx="87" cy="46" r="3.5" fill="#0f172a" />
      <circle cx="74.5" cy="44.5" r="1" fill="#ffffff" />
      <circle cx="88.5" cy="44.5" r="1" fill="#ffffff" />

      {/* Cute Smile */}
      <path d="M76 52 Q80 55 84 52" stroke="#e2e8f0" strokeWidth="1.5" strokeLinecap="round" />

      {/* Magical Weapon / Accessory Element */}
      <line x1="120" y1="35" x2="120" y2="105" stroke={color} strokeWidth="3" strokeLinecap="round" />
      <circle cx="120" cy="30" r="6" fill={color} className="animate-pulse" />
    </svg>
  );
}

/* ================================================================== */
/*  PLAYER AVATARS (24 RPG Playable Heroes)                           */
/* ================================================================== */

export const REALM_AVATARS: Record<string, { accentColor: string; avatars: AvatarData[] }> = {
  "Forgotten Castle": {
    accentColor: "#60a5fa",
    avatars: [
      {
        title: "Knight",
        description: "A valiant champion clad in blue sapphire plate armor with a glowing broadsword.",
        accentColor: "#60a5fa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/knight.png"
            title="Knight"
            fallback={<ChibiCharacterFallback color="#60a5fa" type="Knight" />}
          />
        ),
      },
      {
        title: "Princess",
        description: "A royal spellcaster wielding an ancient sapphire scepter and starlight magic.",
        accentColor: "#60a5fa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/princess.png"
            title="Princess"
            fallback={<ChibiCharacterFallback color="#60a5fa" type="Princess" />}
          />
        ),
      },
      {
        title: "Royal Mage",
        description: "Master of arcane glyphs and ancient floating spellbooks of the realm.",
        accentColor: "#60a5fa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/royal_mage.png"
            title="Royal Mage"
            fallback={<ChibiCharacterFallback color="#60a5fa" type="Royal Mage" />}
          />
        ),
      },
      {
        title: "Castle Guard",
        description: "An unyielding defender wielding a glowing lion-crested tower shield.",
        accentColor: "#60a5fa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/castle_guard.png"
            title="Castle Guard"
            fallback={<ChibiCharacterFallback color="#60a5fa" type="Castle Guard" />}
          />
        ),
      },
    ],
  },
  "Enchanted Forest": {
    accentColor: "#34d399",
    avatars: [
      {
        title: "Elf",
        description: "A swift woodland ranger with antler hood holding a glowing green recurve bow.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/elf.png"
            title="Elf"
            fallback={<ChibiCharacterFallback color="#34d399" type="Elf" />}
          />
        ),
      },
      {
        title: "Forest Fairy",
        description: "An ethereal sprite with translucent butterfly wings radiating nature light.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/forest_fairy.png"
            title="Forest Fairy"
            fallback={<ChibiCharacterFallback color="#34d399" type="Forest Fairy" />}
          />
        ),
      },
      {
        title: "Dryad",
        description: "A mystical nature guardian born from ancient oak trees and crystal moss.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dryad.png"
            title="Dryad"
            fallback={<ChibiCharacterFallback color="#34d399" type="Dryad" />}
          />
        ),
      },
      {
        title: "Nature Witch",
        description: "Harnesses botanical magic, spirit wisps, and ancient forest brews.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dryad.png"
            title="Nature Witch"
            fallback={<ChibiCharacterFallback color="#34d399" type="Nature Witch" />}
          />
        ),
      },
    ],
  },
  "Haunted Manor": {
    accentColor: "#a78bfa",
    avatars: [
      {
        title: "Ghost Girl",
        description: "A phantom spirit in Victorian lace with glowing eyes and a ghostly aura.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/ghost_girl.png"
            title="Ghost Girl"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Ghost Girl" />}
          />
        ),
      },
      {
        title: "Spirit Butler",
        description: "A sleek spectral curator carrying phantom artifacts and skeleton keys.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/spirit_butler.png"
            title="Spirit Butler"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Spirit Butler" />}
          />
        ),
      },
      {
        title: "Phantom Magician",
        description: "A dark cowl magician manipulating prophecy crystal orbs and shadows.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/phantom_magician.png"
            title="Phantom Magician"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Phantom Magician" />}
          />
        ),
      },
      {
        title: "Shadow Witch",
        description: "Weaver of illusions, dark amethyst seals, and ghost manifestations.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/phantom_magician.png"
            title="Shadow Witch"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Shadow Witch" />}
          />
        ),
      },
    ],
  },
  "Steampunk Factory": {
    accentColor: "#fbbf24",
    avatars: [
      {
        title: "Engineer",
        description: "A master mechanic with brass goggles holding a glowing golden wrench.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Engineer"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Engineer" />}
          />
        ),
      },
      {
        title: "Mechanic",
        description: "Tinker specializing in gear networks, levers, and steam pressure traps.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Mechanic"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Mechanic" />}
          />
        ),
      },
      {
        title: "Inventor",
        description: "Visionary creator of steam boilers and revolutionary brass contraptions.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Inventor"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Inventor" />}
          />
        ),
      },
      {
        title: "Clockwork Alchemist",
        description: "An automaton hero forged with a glowing amber chest core and clockwork gears.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Clockwork Alchemist"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Clockwork Alchemist" />}
          />
        ),
      },
    ],
  },
  "Dragon Cavern": {
    accentColor: "#f87171",
    avatars: [
      {
        title: "Dragon Rider",
        description: "A fierce warrior in dragon-scale armor holding a magma spear.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Dragon Rider"
            fallback={<ChibiCharacterFallback color="#f87171" type="Dragon Rider" />}
          />
        ),
      },
      {
        title: "Fire Mage",
        description: "Guardian of dragon fire manipulating floating molten lava spheres.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Fire Mage"
            fallback={<ChibiCharacterFallback color="#f87171" type="Fire Mage" />}
          />
        ),
      },
      {
        title: "Dragon Tamer",
        description: "Bonded with cavern drakes and protector of sacred dragon hearths.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Dragon Tamer"
            fallback={<ChibiCharacterFallback color="#f87171" type="Dragon Tamer" />}
          />
        ),
      },
      {
        title: "Scale Guardian",
        description: "Defender clad in impenetrable dragon-hide with a magma shield.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Scale Guardian"
            fallback={<ChibiCharacterFallback color="#f87171" type="Scale Guardian" />}
          />
        ),
      },
    ],
  },
  "Cosmic Temple": {
    accentColor: "#c084fc",
    avatars: [
      {
        title: "Star Priestess",
        description: "A celestial mage in violet galaxy robes holding a glowing astrolabe ring.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Star Priestess"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Star Priestess" />}
          />
        ),
      },
      {
        title: "Celestial Monk",
        description: "Ascended seeker meditating with orbiting cosmic rings and stellar aura.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Celestial Monk"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Celestial Monk" />}
          />
        ),
      },
      {
        title: "Galaxy Mage",
        description: "Scholar of galaxy charts holding floating planetary orb maps.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Galaxy Mage"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Galaxy Mage" />}
          />
        ),
      },
      {
        title: "Astral Oracle",
        description: "Weaver of dimensional portals and time-bending stardust hourglasses.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Astral Oracle"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Astral Oracle" />}
          />
        ),
      },
    ],
  },
};

/* ================================================================== */
/*  CASTLE ARCHITECT - COZY INDIE RPG CHIBI CHARACTER ARTWORK         */
/* ================================================================== */

function CastleArchitectChibiArt() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 160 210"
      fill="none"
      className="drop-shadow-[0_8px_16px_rgba(0,0,0,0.5)]"
    >
      {/* 1. Deep Burgundy Hooded Cape (Back section) */}
      <path
        d="M45 75 Q30 115 38 175 Q80 185 122 175 Q130 115 115 75 Z"
        fill="#881337"
        stroke="#4c0519"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* Cape folds & shading */}
      <path d="M48 105 Q40 145 44 174 M112 105 Q120 145 116 174 M80 90 V178" stroke="#710e2d" strokeWidth="2" strokeLinecap="round" />

      {/* 2. Legs & Medieval Leather Boots */}
      {/* Trousers */}
      <rect x="62" y="145" width="14" height="28" fill="#3f2314" />
      <rect x="84" y="145" width="14" height="28" fill="#3f2314" />
      {/* Leather Boots */}
      <path d="M58 168 C58 165 62 162 69 162 C76 162 78 165 78 170 V184 C78 187 74 188 65 188 C58 188 58 184 58 184 Z" fill="#451a03" stroke="#270e02" strokeWidth="2" />
      <path d="M82 168 C82 165 84 162 91 162 C98 162 102 165 102 170 V184 C102 188 95 188 88 188 C82 188 82 187 82 184 Z" fill="#451a03" stroke="#270e02" strokeWidth="2" />
      {/* Boot cuffs */}
      <rect x="57" y="160" width="22" height="6" rx="2" fill="#78350f" stroke="#270e02" strokeWidth="1.5" />
      <rect x="81" y="160" width="22" height="6" rx="2" fill="#78350f" stroke="#270e02" strokeWidth="1.5" />

      {/* 3. Brown Leather Craftsman's Tunic */}
      <path d="M50 78 Q80 72 110 78 C114 115 112 145 110 152 C80 156 80 156 50 152 C48 145 46 115 50 78 Z" fill="#92400e" stroke="#451a03" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Tunic cloth trim & collar */}
      <path d="M70 76 L80 96 L90 76" fill="#b45309" stroke="#451a03" strokeWidth="2" />
      <path d="M80 96 V150" stroke="#78350f" strokeWidth="2" strokeDasharray="3 3" />

      {/* 4. Leather Belt & Builder's Tool Kit */}
      <rect x="48" y="130" width="64" height="12" rx="2" fill="#451a03" stroke="#270e02" strokeWidth="2" />
      <rect x="74" y="127" width="12" height="18" rx="2" fill="#d97706" stroke="#78350f" strokeWidth="1.8" />
      <rect x="77" y="130" width="6" height="12" fill="#fef08a" />

      {/* Belt Attachment 1: Small Rolled Blueprints on Belt */}
      <rect x="94" y="136" width="18" height="22" rx="3" fill="#38bdf8" stroke="#0284c7" strokeWidth="1.8" transform="rotate(15 94 136)" />
      <line x1="97" y1="140" x2="108" y2="143" stroke="#e0f2fe" strokeWidth="1.5" transform="rotate(15 94 136)" />
      <line x1="97" y1="146" x2="108" y2="149" stroke="#e0f2fe" strokeWidth="1.5" transform="rotate(15 94 136)" />

      {/* Belt Attachment 2: Mason Hammer */}
      <path d="M44 140 L52 142 L50 165 L44 163 Z" fill="#78350f" stroke="#270e02" strokeWidth="1.5" />
      <rect x="39" y="138" width="16" height="7" rx="1.5" fill="#64748b" stroke="#334155" strokeWidth="1.5" />

      {/* Belt Attachment 3: Tiny Drafting Compass */}
      <path d="M56 138 L52 152 M56 138 L60 152" stroke="#fbbf24" strokeWidth="1.8" strokeLinecap="round" />

      {/* 5. Arms & Hands */}
      {/* Left Arm: Fingerless Glove holding Blueprint Scroll */}
      <path d="M48 82 L32 108 L42 114 L54 90 Z" fill="#92400e" stroke="#451a03" strokeWidth="2" />
      {/* Left Hand Fingerless Glove */}
      <circle cx="30" cy="112" r="7" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
      {/* Rolled Blueprint Scroll in Hand */}
      <g transform="rotate(-25 28 110)">
        <rect x="12" y="96" width="34" height="20" rx="4" fill="#fef08a" stroke="#ca8a04" strokeWidth="2" />
        <ellipse cx="12" cy="106" rx="3" ry="10" fill="#e0f2fe" stroke="#0284c7" strokeWidth="1.5" />
        <ellipse cx="46" cy="106" rx="3" ry="10" fill="#fef08a" stroke="#ca8a04" strokeWidth="1.5" />
        {/* Ribbon tied around blueprint */}
        <rect x="26" y="96" width="5" height="20" fill="#be123c" />
        <path d="M22 102 Q28 98 34 102 M22 110 Q28 106 34 110" stroke="#0284c7" strokeWidth="1" />
      </g>

      {/* Right Arm: Fingerless Glove holding Wooden Measuring Ruler */}
      <path d="M112 82 L128 108 L118 114 L106 90 Z" fill="#92400e" stroke="#451a03" strokeWidth="2" />
      <circle cx="130" cy="112" r="7" fill="#78350f" stroke="#451a03" strokeWidth="1.5" />
      {/* Wooden Drafting Ruler / Compass */}
      <rect x="128" y="98" width="6" height="32" rx="1.5" fill="#d97706" stroke="#78350f" strokeWidth="1.5" transform="rotate(18 128 98)" />
      <line x1="130" y1="104" x2="134" y2="105" stroke="#451a03" strokeWidth="1" transform="rotate(18 128 98)" />
      <line x1="130" y1="110" x2="134" y2="111" stroke="#451a03" strokeWidth="1" transform="rotate(18 128 98)" />

      {/* 6. Burgundy Hood Around Shoulders */}
      <path d="M42 74 C42 60 118 60 118 74 Q80 92 42 74 Z" fill="#be123c" stroke="#881337" strokeWidth="2.2" />

      {/* 7. Cute Chibi Head & Hairstyle */}
      {/* Head base */}
      <circle cx="80" cy="48" r="32" fill="#fed7aa" stroke="#78350f" strokeWidth="2.5" />
      
      {/* Warm Soft Messy Hair */}
      <path d="M48 44 C46 25 60 14 80 14 C100 14 114 25 112 44 C108 34 100 28 80 28 C60 28 52 34 48 44 Z" fill="#7c2d12" stroke="#451a03" strokeWidth="2" />
      {/* Hair Bangs */}
      <path d="M52 36 Q64 44 72 38 Q82 46 94 36 Q104 42 108 36" fill="#7c2d12" stroke="#451a03" strokeWidth="1.8" />
      <path d="M60 26 Q70 18 80 24 Q90 18 100 26" stroke="#9a3412" strokeWidth="2" fill="none" />

      {/* 8. Expressive Friendly Face */}
      {/* Soft Rosy Cheeks */}
      <ellipse cx="58" cy="54" rx="6" ry="3.5" fill="#fca5a5" opacity="0.65" />
      <ellipse cx="102" cy="54" rx="6" ry="3.5" fill="#fca5a5" opacity="0.65" />

      {/* Large Warm Friendly Chibi Eyes */}
      {/* Left Eye */}
      <ellipse cx="66" cy="48" rx="7.5" ry="9.5" fill="#451a03" />
      <ellipse cx="66" cy="49" rx="5.5" ry="7.5" fill="#b45309" />
      <circle cx="66" cy="51" r="3" fill="#78350f" />
      <circle cx="63.5" cy="44.5" r="2.8" fill="#ffffff" />
      <circle cx="68" cy="52" r="1.2" fill="#ffffff" />
      {/* Right Eye */}
      <ellipse cx="94" cy="48" rx="7.5" ry="9.5" fill="#451a03" />
      <ellipse cx="94" cy="49" rx="5.5" ry="7.5" fill="#b45309" />
      <circle cx="94" cy="51" r="3" fill="#78350f" />
      <circle cx="91.5" cy="44.5" r="2.8" fill="#ffffff" />
      <circle cx="96" cy="52" r="1.2" fill="#ffffff" />

      {/* Eyebrows */}
      <path d="M58 36 Q66 33 72 37" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M88 37 Q94 33 102 36" stroke="#7c2d12" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Friendly Soft Smile */}
      <path d="M74 57 Q80 63 86 57" stroke="#78350f" strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* Tiny Architect Pencil behind ear */}
      <rect x="106" y="38" width="4" height="16" rx="1" fill="#fbbf24" stroke="#78350f" strokeWidth="1" transform="rotate(25 106 38)" />
    </svg>
  );
}

/* ================================================================== */
/*  CREATOR AVATARS (24 World Forgers)                                */
/* ================================================================== */

export const CREATOR_REALM_AVATARS: Record<string, { accentColor: string; avatars: AvatarData[] }> = {
  "Forgotten Castle": {
    accentColor: "#60a5fa",
    avatars: [
      {
        title: "Castle Architect",
        description: "Master of stone fortress blueprints, drawbridges, and royal keeps.",
        accentColor: "#60a5fa",
        icon: <CastleArchitectChibiArt />,
      },
      {
        title: "Royal Archivist",
        description: "Keeper of ancient scrolls, kingdom seals, and genealogical secrets.",
        accentColor: "#60a5fa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/royal_mage.png"
            title="Royal Archivist"
            fallback={<ChibiCharacterFallback color="#60a5fa" type="Royal Archivist" />}
          />
        ),
      },
      {
        title: "Rune Mason",
        description: "Craftsman carving protective magical runes into castle stone walls.",
        accentColor: "#60a5fa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/castle_guard.png"
            title="Rune Mason"
            fallback={<ChibiCharacterFallback color="#60a5fa" type="Rune Mason" />}
          />
        ),
      },
      {
        title: "Ancient Curator",
        description: "Preserver of forgotten royal relics, crowns, and cursed artifacts.",
        accentColor: "#60a5fa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/princess.png"
            title="Ancient Curator"
            fallback={<ChibiCharacterFallback color="#60a5fa" type="Ancient Curator" />}
          />
        ),
      },
    ],
  },
  "Enchanted Forest": {
    accentColor: "#34d399",
    avatars: [
      {
        title: "Forest Keeper",
        description: "Guardian of sacred groves and ancient woodland sanctuaries.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dryad.png"
            title="Forest Keeper"
            fallback={<ChibiCharacterFallback color="#34d399" type="Forest Keeper" />}
          />
        ),
      },
      {
        title: "Nature Sculptor",
        description: "Shapes living trees, vines, and crystal flora into puzzle rooms.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/forest_fairy.png"
            title="Nature Sculptor"
            fallback={<ChibiCharacterFallback color="#34d399" type="Nature Sculptor" />}
          />
        ),
      },
      {
        title: "Spirit Gardener",
        description: "Nurtures glowing spirit motes and magical botanical mazes.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/forest_fairy.png"
            title="Spirit Gardener"
            fallback={<ChibiCharacterFallback color="#34d399" type="Spirit Gardener" />}
          />
        ),
      },
      {
        title: "Woodland Architect",
        description: "Master builder of canopy sanctuaries and ancient tree bridges.",
        accentColor: "#34d399",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/elf.png"
            title="Woodland Architect"
            fallback={<ChibiCharacterFallback color="#34d399" type="Woodland Architect" />}
          />
        ),
      },
    ],
  },
  "Haunted Manor": {
    accentColor: "#a78bfa",
    avatars: [
      {
        title: "Phantom Curator",
        description: "Collector of spectral relics, haunted portraits, and dark heirlooms.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/phantom_magician.png"
            title="Phantom Curator"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Phantom Curator" />}
          />
        ),
      },
      {
        title: "Manor Keeper",
        description: "Overseer of ghostly estates where every corridor conceals a trap.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/spirit_butler.png"
            title="Manor Keeper"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Manor Keeper" />}
          />
        ),
      },
      {
        title: "Shadow Weaver",
        description: "Weaver of illusions, shifting shadows, and phantom doorways.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/ghost_girl.png"
            title="Shadow Weaver"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Shadow Weaver" />}
          />
        ),
      },
      {
        title: "Haunted Archivist",
        description: "Chronicles paranormal histories and spirit manifestations.",
        accentColor: "#a78bfa",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/phantom_magician.png"
            title="Haunted Archivist"
            fallback={<ChibiCharacterFallback color="#a78bfa" type="Haunted Archivist" />}
          />
        ),
      },
    ],
  },
  "Steampunk Factory": {
    accentColor: "#fbbf24",
    avatars: [
      {
        title: "Master Engineer",
        description: "Visionary designer of massive gear networks and pressure puzzles.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Master Engineer"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Master Engineer" />}
          />
        ),
      },
      {
        title: "Clockwork Architect",
        description: "Draftsman of ticking brass labyrinths and spring-loaded chambers.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Clockwork Architect"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Clockwork Architect" />}
          />
        ),
      },
      {
        title: "Steam Inventor",
        description: "Pioneering creator of steam boilers and mechanical puzzle traps.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Steam Inventor"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Steam Inventor" />}
          />
        ),
      },
      {
        title: "Gearsmith",
        description: "Craftsman of precision cogs, levers, and brass lock mechanisms.",
        accentColor: "#fbbf24",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/engineer.png"
            title="Gearsmith"
            fallback={<ChibiCharacterFallback color="#fbbf24" type="Gearsmith" />}
          />
        ),
      },
    ],
  },
  "Dragon Cavern": {
    accentColor: "#f87171",
    avatars: [
      {
        title: "Dragon Forge Master",
        description: "Smith forging obsidian chambers and puzzle vaults in dragon fire.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Dragon Forge Master"
            fallback={<ChibiCharacterFallback color="#f87171" type="Dragon Forge Master" />}
          />
        ),
      },
      {
        title: "Crystal Smith",
        description: "Shaper of glowing subterranean crystal veins and gem locks.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Crystal Smith"
            fallback={<ChibiCharacterFallback color="#f87171" type="Crystal Smith" />}
          />
        ),
      },
      {
        title: "Flame Artisan",
        description: "Sculptor of magma conduits and fiery dragon trials.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Flame Artisan"
            fallback={<ChibiCharacterFallback color="#f87171" type="Flame Artisan" />}
          />
        ),
      },
      {
        title: "Ancient Beast Keeper",
        description: "Guardian of sacred dragon eggs and primordial cavern drakes.",
        accentColor: "#f87171",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/dragon_rider.png"
            title="Ancient Beast Keeper"
            fallback={<ChibiCharacterFallback color="#f87171" type="Ancient Beast Keeper" />}
          />
        ),
      },
    ],
  },
  "Cosmic Temple": {
    accentColor: "#c084fc",
    avatars: [
      {
        title: "Star Architect",
        description: "Designer of celestial sanctuaries, star bridges, and constellation grids.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Star Architect"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Star Architect" />}
          />
        ),
      },
      {
        title: "Astral Cartographer",
        description: "Mapmaker charting galaxy pathways, portals, and cosmic coordinates.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Astral Cartographer"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Astral Cartographer" />}
          />
        ),
      },
      {
        title: "Cosmic Sage",
        description: "Keeper of time-bending anomalies and ancient galaxy lore.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Cosmic Sage"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Cosmic Sage" />}
          />
        ),
      },
      {
        title: "Celestial Builder",
        description: "Weaver of astral threads and dimensional puzzle chambers.",
        accentColor: "#c084fc",
        icon: (
          <AvatarArtwork
            imageSrc="/avatars/star_priestess.png"
            title="Celestial Builder"
            fallback={<ChibiCharacterFallback color="#c084fc" type="Celestial Builder" />}
          />
        ),
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/*  Grid Component                                                     */
/* ------------------------------------------------------------------ */

interface AvatarGridProps {
  selectedRealm: string;
  role?: "player" | "creator";
  targetPath?: string;
}

export function AvatarGrid({
  selectedRealm,
  role = "player",
  targetPath = "/player/dashboard",
}: AvatarGridProps) {
  const avatarMap = role === "creator" ? CREATOR_REALM_AVATARS : REALM_AVATARS;
  const realmInfo = avatarMap[selectedRealm] || avatarMap["Forgotten Castle"];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-6 w-full max-w-6xl mx-auto px-4">
      {realmInfo.avatars.map((avatar, i) => (
        <AvatarCard
          key={avatar.title}
          title={avatar.title}
          description={avatar.description}
          icon={avatar.icon}
          accentColor={avatar.accentColor}
          realmName={selectedRealm}
          delay={i * 0.12}
          role={role}
          targetPath={targetPath}
        />
      ))}
    </div>
  );
}
