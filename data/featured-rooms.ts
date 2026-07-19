export interface FeaturedRoom {
  id: string;
  title: string;
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Expert";
  duration: string;
  players: string;
  rating: number;
  theme: string;
  gradient: string;
}

export const featuredRooms: FeaturedRoom[] = [
  {
    id: "obsidian-vault",
    title: "The Obsidian Vault",
    description:
      "Descend into a cursed dungeon where ancient runes guard a relic of forbidden power. Decode shifting stone mechanisms before the vault seals forever.",
    difficulty: "Expert",
    duration: "45 min",
    players: "1–4",
    rating: 4.9,
    theme: "Dark Fantasy",
    gradient: "from-violet-950 via-purple-900 to-indigo-950",
  },
  {
    id: "neon-cipher-lab",
    title: "Neon Cipher Lab",
    description:
      "A rogue AI has locked down a futuristic research facility. Rewire holographic panels, crack encrypted terminals, and escape before the system purges intruders.",
    difficulty: "Intermediate",
    duration: "35 min",
    players: "1–3",
    rating: 4.7,
    theme: "Cyber Mystique",
    gradient: "from-blue-950 via-indigo-900 to-cyan-950",
  },
  {
    id: "eldritch-grove",
    title: "Whispers of Eldritch Grove",
    description:
      "Moonlight filters through twisted branches as enchanted flora reveals hidden paths. Solve nature-bound riddles to break the forest's ancient curse.",
    difficulty: "Beginner",
    duration: "30 min",
    players: "1–2",
    rating: 4.8,
    theme: "Enchanted Wilds",
    gradient: "from-emerald-950 via-teal-900 to-purple-950",
  },
];
