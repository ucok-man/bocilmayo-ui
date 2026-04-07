import {
  GameControllerIcon,
  ShoppingCartIcon,
  StarIcon,
} from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useState } from "react";
import type { Game } from "~/data/games";

const cardVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.97 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: "easeOut" as const },
  },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2 } },
};

export { cardVariants };

export default function GameCard({ game }: { game: Game }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.a
      href={`/games/${game.id}/products`}
      variants={cardVariants}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative flex flex-col rounded-2xl overflow-hidden border border-border/40 bg-card hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 cursor-pointer select-none"
    >
      {/* Image */}
      <div className="relative aspect-video overflow-hidden bg-secondary">
        <img
          src={game.image}
          alt={game.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />

        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent" />

        {/* Colored top accent on hover */}
        <motion.div
          className="absolute inset-0"
          animate={{ opacity: hovered ? 0.15 : 0 }}
          transition={{ duration: 0.4 }}
          style={{
            background: `linear-gradient(180deg, ${game.accent}80, transparent 50%)`,
          }}
        />

        {/* Badges */}
        <div className="absolute top-2.5 left-2.5 flex flex-col gap-1">
          {game.isHot && (
            <span className="inline-flex items-center gap-1 text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white backdrop-blur-sm bg-[#ff443380] border border-[#ff443340]">
              🔥 Hot
            </span>
          )}
          {game.isNew && (
            <span className="inline-flex items-center gap-1 text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white backdrop-blur-sm bg-[#22c55e60] border border-[#22c55e30]">
              ✦ Baru
            </span>
          )}
        </div>

        {/* Bottom game name */}
        <div className="absolute bottom-0 left-0 right-0 p-3 z-10">
          <p className="font-heading font-bold text-[13px] text-white leading-snug line-clamp-2">
            {game.name}
          </p>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {game.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="text-[9px] font-heading font-semibold text-white/60 bg-white/8 px-1.5 py-0.5 rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Hover cart button */}
        <motion.div
          className="absolute top-2.5 right-2.5 z-20"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1 : 0.7 }}
          transition={{ duration: 0.2 }}
        >
          <button
            className="w-7 h-7 rounded-lg flex items-center justify-center text-white backdrop-blur-sm transition-all duration-200 hover:scale-110 active:scale-95"
            style={{ background: `${game.accent}90` }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
            }}
            aria-label="Top Up"
          >
            <ShoppingCartIcon size={13} weight="fill" />
          </button>
        </motion.div>

        {/* Color accent line at bottom */}
        <motion.div
          className="absolute bottom-0 left-0 h-0.5 z-20"
          animate={{ width: hovered ? "100%" : "0%" }}
          transition={{ duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
          style={{ background: game.accent }}
        />
      </div>

      {/* Card footer */}
      <div className="p-3 space-y-1.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] text-muted-foreground font-heading">
            Mulai dari
          </span>
          <div className="flex items-center gap-1 text-muted-foreground/60">
            <StarIcon size={10} weight="fill" className="text-amber-400" />
            <span className="text-[10px] font-mono tabular-nums">
              {game.rating}
            </span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-heading font-bold text-[13px] text-foreground">
            {game.startingPrice}
          </span>
          <span className="text-[10px] text-muted-foreground/60 tabular-nums">
            {game.sales} terjual
          </span>
        </div>
      </div>
    </motion.a>
  );
}

// ── Empty state ───────────────────────────────────────────────────────────────

export function GamesEmptyState({ onReset }: { onReset: () => void }) {
  return (
    <motion.div
      key="empty"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center py-24 gap-4 text-center"
    >
      <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center">
        <GameControllerIcon
          size={28}
          className="text-muted-foreground"
          weight="fill"
        />
      </div>
      <div>
        <p className="font-heading font-bold text-base text-foreground">
          Game tidak ditemukan
        </p>
        <p className="text-sm text-muted-foreground mt-1">
          Coba kata kunci atau filter lain
        </p>
      </div>
      <button
        onClick={onReset}
        className="text-xs text-primary hover:underline font-semibold mt-1"
      >
        Reset semua filter
      </button>
    </motion.div>
  );
}
