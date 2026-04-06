import { ArrowDownIcon, SortAscendingIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import type { CategoryId, SortValue } from "~/data/games";
import { CATEGORIES, SORT_OPTIONS } from "~/data/games";

interface GamesFilterBarProps {
  activeCategory: CategoryId;
  onCategoryChange: (category: CategoryId) => void;
  sortBy: SortValue;
  onSortChange: (sort: SortValue) => void;
  filteredCount: number;
}

export default function GamesFilterBar({
  activeCategory,
  onCategoryChange,
  sortBy,
  onSortChange,
  filteredCount,
}: GamesFilterBarProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1 }}
      className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between"
    >
      {/* Category pills — horizontal scroll on mobile */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide w-full sm:w-auto">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              whileTap={{ scale: 0.95 }}
              className={[
                "shrink-0 h-8 px-4 rounded-full text-xs font-heading font-semibold transition-all duration-200 border",
                isActive
                  ? "bg-primary text-white border-primary shadow-sm shadow-primary/30"
                  : "bg-secondary/60 text-muted-foreground border-border/40 hover:bg-secondary hover:text-foreground",
              ].join(" ")}
            >
              {cat.label}
            </motion.button>
          );
        })}
      </div>

      {/* Sort + count */}
      <div className="flex items-center gap-2 shrink-0">
        <span className="text-[11px] text-muted-foreground tabular-nums hidden sm:block">
          {filteredCount} game
        </span>
        <div className="h-4 w-px bg-border/60 hidden sm:block" />

        <div className="relative flex items-center">
          <SortAscendingIcon
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            size={14}
            weight="bold"
          />
          <select
            value={sortBy}
            onChange={(e) => onSortChange(e.target.value as SortValue)}
            className="h-8 pl-8 pr-8 text-xs font-heading font-semibold bg-secondary/60 border border-border/40 text-foreground rounded-xl appearance-none focus:outline-none focus:border-primary/40 cursor-pointer transition-all duration-200 hover:bg-secondary"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ArrowDownIcon
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            size={11}
            weight="bold"
          />
        </div>
      </div>
    </motion.div>
  );
}
