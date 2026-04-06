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
    id: "mobile-legends",
    name: "Mobile Legends",
    category: "moba",
    image: "/mobile-legends.jpg",
    accent: "#c084fc",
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
    accent: "#4ade80",
    tags: ["Diamonds", "Top Up"],
    startingPrice: "Rp 1.500",
    rating: 4.8,
    sales: "28K+",
    isHot: true,
  },
  {
    id: "pubg-mobile",
    name: "PUBG Mobile",
    category: "battle-royale",
    image: "/mobile-legends.jpg",
    accent: "#fbbf24",
    tags: ["UC", "Royal Pass"],
    startingPrice: "Rp 2.000",
    rating: 4.7,
    sales: "15K+",
  },
  {
    id: "genshin-impact",
    name: "Genshin Impact",
    category: "rpg",
    image: "/mobile-legends.jpg",
    accent: "#60a5fa",
    tags: ["Genesis Crystal", "Welkin"],
    startingPrice: "Rp 2.000",
    rating: 4.9,
    sales: "21K+",
    isHot: true,
  },
  {
    id: "honkai-star-rail",
    name: "Honkai: Star Rail",
    category: "rpg",
    image: "/mobile-legends.jpg",
    accent: "#06b6d4",
    tags: ["Oneiric Shard", "Express Pass"],
    startingPrice: "Rp 2.000",
    rating: 4.9,
    sales: "18K+",
    isNew: true,
  },
  {
    id: "cod-mobile",
    name: "COD Mobile",
    category: "fps",
    image: "/mobile-legends.jpg",
    accent: "#22c55e",
    tags: ["CP", "Battle Pass"],
    startingPrice: "Rp 1.500",
    rating: 4.6,
    sales: "9K+",
  },
  {
    id: "valorant",
    name: "Valorant",
    category: "fps",
    image: "/mobile-legends.jpg",
    accent: "#f87171",
    tags: ["VP", "Battle Pass"],
    startingPrice: "Rp 2.500",
    rating: 4.8,
    sales: "11K+",
    isNew: true,
  },
  {
    id: "clash-of-clans",
    name: "Clash of Clans",
    category: "strategy",
    image: "/mobile-legends.jpg",
    accent: "#fb923c",
    tags: ["Gems", "Gold Pass"],
    startingPrice: "Rp 1.000",
    rating: 4.5,
    sales: "7K+",
  },
  {
    id: "efootball",
    name: "eFootball",
    category: "sports",
    image: "/mobile-legends.jpg",
    accent: "#a78bfa",
    tags: ["Coins", "myClub"],
    startingPrice: "Rp 1.500",
    rating: 4.4,
    sales: "5K+",
  },
  {
    id: "arena-of-valor",
    name: "Arena of Valor",
    category: "moba",
    image: "/mobile-legends.jpg",
    accent: "#f472b6",
    tags: ["Voucher", "Season Pass"],
    startingPrice: "Rp 1.500",
    rating: 4.5,
    sales: "6K+",
  },
  {
    id: "league-of-legends",
    name: "League of Legends",
    category: "moba",
    image: "/mobile-legends.jpg",
    accent: "#818cf8",
    tags: ["RP", "Wild Cores"],
    startingPrice: "Rp 2.000",
    rating: 4.8,
    sales: "12K+",
  },
  {
    id: "zenless-zone-zero",
    name: "Zenless Zone Zero",
    category: "rpg",
    image: "/mobile-legends.jpg",
    accent: "#fb7185",
    tags: ["Polychrome", "Inter-Knot"],
    startingPrice: "Rp 2.000",
    rating: 4.8,
    sales: "14K+",
    isNew: true,
  },
];
