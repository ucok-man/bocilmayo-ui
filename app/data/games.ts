export const CATEGORIES = [
  { id: "all", label: "Semua" },
  { id: "moba", label: "MOBA" },
  { id: "battle-royale", label: "Battle Royale" },
  { id: "rpg", label: "RPG" },
  { id: "fps", label: "FPS" },
  { id: "strategy", label: "Strategy" },
  { id: "sports", label: "Sports" },
] as const;

export type CategoryId = (typeof CATEGORIES)[number]["id"];

export const SORT_OPTIONS = [
  { value: "popular", label: "Terpopuler" },
  { value: "az", label: "A → Z" },
  { value: "za", label: "Z → A" },
  { value: "newest", label: "Terbaru" },
] as const;

export type SortValue = (typeof SORT_OPTIONS)[number]["value"];

export interface Game {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  image: string;
  accent: string;
  tags: string[];
  startingPrice: string;
  rating: number;
  sales: string;
  isHot?: boolean;
  isNew?: boolean;
}

export const GAMES: Game[] = [
  {
    id: "growtopia",
    name: "Growtopia",
    category: "strategy",
    image: "/mobile-legends.jpg",
    accent: "#ff7797",
    tags: ["GrowToken", "Gems"],
    startingPrice: "Rp 1.000",
    rating: 4.6,
    sales: "8K+",
  },
  {
    id: "genshin-impact",
    name: "Genshin Impact",
    category: "rpg",
    image: "/mobile-legends.jpg",
    accent: "#ff7797",
    tags: ["Genesis Crystal", "Welkin"],
    startingPrice: "Rp 2.000",
    rating: 4.9,
    sales: "21K+",
    isHot: true,
  },
  {
    id: "honor-of-kings",
    name: "Honor of Kings",
    category: "moba",
    image: "/mobile-legends.jpg",
    accent: "#ff7797",
    tags: ["Token", "Season Pass"],
    startingPrice: "Rp 1.500",
    rating: 4.7,
    sales: "10K+",
    isNew: true,
  },
  {
    id: "mobile-legends",
    name: "Mobile Legends",
    category: "moba",
    image: "/mobile-legends.jpg",
    accent: "#ff7797",
    tags: ["Diamonds", "Weekly Pass"],
    startingPrice: "Rp 1.500",
    rating: 4.9,
    sales: "32K+",
    isHot: true,
  },
  {
    id: "free-fire",
    name: "Free Fire",
    category: "battle-royale",
    image: "/mobile-legends.jpg",
    accent: "#ff7797",
    tags: ["Diamonds", "Top Up"],
    startingPrice: "Rp 1.500",
    rating: 4.8,
    sales: "28K+",
    isHot: true,
  },
];
