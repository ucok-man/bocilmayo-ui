import { FunnelIcon, XIcon } from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";

interface GamesActiveFiltersProps {
  searchQuery: string;
  localSearch: string;
  activeCategory: string;
  activeCategoryLabel: string;
  onClearSearch: () => void;
  onClearCategory: () => void;
}

export default function GamesActiveFilters({
  searchQuery,
  localSearch,
  activeCategory,
  activeCategoryLabel,
  onClearSearch,
  onClearCategory,
}: GamesActiveFiltersProps) {
  const hasFilters = searchQuery || activeCategory !== "all";

  return (
    <AnimatePresence>
      {hasFilters && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-2 flex-wrap overflow-hidden"
        >
          <span className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider flex items-center gap-1">
            <FunnelIcon size={11} weight="fill" />
            Filter aktif:
          </span>

          {activeCategory !== "all" && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[10px] font-semibold bg-primary/10 text-primary border border-primary/20"
            >
              {activeCategoryLabel}
              <button
                onClick={onClearCategory}
                className="hover:text-primary/60"
              >
                <XIcon size={10} weight="bold" />
              </button>
            </motion.span>
          )}

          {searchQuery && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="inline-flex items-center gap-1.5 h-6 px-2.5 rounded-full text-[10px] font-semibold bg-secondary text-muted-foreground border border-border/60"
            >
              "{localSearch}"
              <button onClick={onClearSearch} className="hover:text-foreground">
                <XIcon size={10} weight="bold" />
              </button>
            </motion.span>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
