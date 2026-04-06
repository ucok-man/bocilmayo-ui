import { AnimatePresence, motion } from "framer-motion";
import type { CategoryId, Game, SortValue } from "~/data/games";
import GameCard, { GamesEmptyState } from "./game-card";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.05 },
  },
};

interface GamesGridProps {
  games: Game[];
  activeCategory: CategoryId;
  sortBy: SortValue;
  onResetFilters: () => void;
}

export default function GamesGrid({
  games,
  activeCategory,
  sortBy,
  onResetFilters,
}: GamesGridProps) {
  return (
    <AnimatePresence mode="wait">
      {games.length === 0 ? (
        <GamesEmptyState onReset={onResetFilters} />
      ) : (
        <motion.div
          key={`${activeCategory}-${sortBy}`}
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
