import { parseAsString, useQueryStates } from "nuqs";
import { useMemo } from "react";
import GamesActiveFilters from "~/components/games/games-active-filters";
import GamesFilterBar from "~/components/games/games-filter-bar";
import GamesGrid from "~/components/games/games-grid";
import GamesHero from "~/components/games/games-hero";
import { CATEGORIES, GAMES } from "~/data/games";
import type { CategoryId, SortValue } from "~/data/games";

const gameSearchParams = {
  q: parseAsString.withDefault(""),
  category: parseAsString.withDefault("all"),
  sort: parseAsString.withDefault("popular"),
};

export default function GamesPage() {
  const [{ q, category, sort }, setParams] = useQueryStates(gameSearchParams);

  const searchQuery = q.trim().toLowerCase();

  const filtered = useMemo(() => {
    let list = [...GAMES];

    if (category !== "all") {
      list = list.filter((g) => g.category === category);
    }

    if (searchQuery) {
      list = list.filter(
        (g) =>
          g.name.toLowerCase().includes(searchQuery) ||
          g.tags.some((t) => t.toLowerCase().includes(searchQuery)),
      );
    }

    switch (sort) {
      case "az":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "za":
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "newest":
        list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      default:
        list.sort((a, b) => parseFloat(b.sales) - parseFloat(a.sales));
    }

    return list;
  }, [category, searchQuery, sort]);

  const activeCategoryLabel =
    CATEGORIES.find((c) => c.id === category)?.label ?? "Semua";

  function handleResetFilters() {
    setParams({ q: null, category: null, sort: null });
  }

  return (
    <div className="min-h-screen p-4 md:p-6 space-y-6 min-w-0 w-full overflow-x-hidden">
      <GamesHero
        search={q}
        onSearchChange={(value) => setParams({ q: value || null })}
        onClearSearch={() => setParams({ q: null })}
      />

      <GamesFilterBar
        activeCategory={category as CategoryId}
        onCategoryChange={(value) =>
          setParams({ category: value === "all" ? null : value })
        }
        sortBy={sort as SortValue}
        onSortChange={(value) =>
          setParams({ sort: value === "popular" ? null : value })
        }
        filteredCount={filtered.length}
      />

      <GamesActiveFilters
        searchQuery={searchQuery}
        localSearch={q}
        activeCategory={category}
        activeCategoryLabel={activeCategoryLabel}
        onClearSearch={() => setParams({ q: null })}
        onClearCategory={() => setParams({ category: null })}
      />

      <GamesGrid
        games={filtered}
        activeCategory={category as CategoryId}
        sortBy={sort as SortValue}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}
