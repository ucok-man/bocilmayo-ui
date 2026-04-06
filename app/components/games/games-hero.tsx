import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { GAMES } from "~/data/games";

interface GamesHeroProps {
  search: string;
  onSearchChange: (value: string) => void;
  onClearSearch: () => void;
}

export default function GamesHero({
  search,
  onSearchChange,
  onClearSearch,
}: GamesHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.25, 0.8, 0.25, 1] }}
      className="relative rounded-3xl overflow-hidden px-6 py-10 md:px-10 md:py-12"
      style={{
        background:
          "linear-gradient(135deg, var(--tw-bg-hero-from, #18011e) 0%, #0f0514 50%, #06060a 100%)",
      }}
    >
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute -top-12 -right-12 w-72 h-72 rounded-full blur-[80px] opacity-30"
          style={{
            background: "radial-gradient(circle, #ff779780, transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-8 -left-8 w-56 h-56 rounded-full blur-[60px] opacity-20"
          style={{
            background: "radial-gradient(circle, #7c3aed60, transparent 70%)",
          }}
        />
        {/* Decorative grid lines */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="grid"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 40 0 L 0 0 0 40"
                fill="none"
                stroke="white"
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative z-10 flex flex-col sm:flex-row sm:items-end gap-4 justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-heading font-bold tracking-[0.2em] uppercase text-primary/80 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
              <span className="w-1 h-1 rounded-full bg-primary" />
              Top Up Store
            </span>
          </div>
          <h1 className="font-heading font-bold text-3xl md:text-4xl text-white leading-tight">
            Semua{" "}
            <span className="bg-linear-to-r from-primary to-[#c850c0] bg-clip-text text-transparent">
              Game
            </span>
          </h1>
          <p className="text-white/40 text-sm mt-2 max-w-sm">
            {GAMES.length} game tersedia · mulai dari Rp 1.000
          </p>
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <MagnifyingGlassIcon
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 pointer-events-none"
            size={15}
            weight="bold"
          />
          <input
            type="text"
            value={search}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Cari game..."
            className="w-full h-10 pl-9 pr-8 text-sm bg-white/6 border border-white/10 text-white placeholder:text-white/30 rounded-xl focus:outline-none focus:border-primary/50 focus:bg-white/9 transition-all duration-200"
          />
          {search && (
            <button
              onClick={onClearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60 transition-colors"
            >
              <XIcon size={13} weight="bold" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
