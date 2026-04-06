import { ArrowLeftIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { useRef } from "react";
import type { Swiper as SwiperType } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

interface Game {
  id: string;
  name: string;
  tagline: string;
  bg: string;
  color: string;
  tag?: string;
}

const games: Game[] = [
  {
    id: "ml",
    name: "Mobile Legends",
    tagline: "Jadilah yang Terkuat di Land of Dawn",
    bg: "/mobile-legends.jpg",
    color: "#c084fc",
    tag: "Terlaris",
  },
  {
    id: "ff",
    name: "Free Fire",
    tagline: "Survive, Squad Up, and Dominate",
    bg: "/mobile-legends.jpg",
    color: "#4ade80",
    tag: "Hot",
  },
  {
    id: "pubg",
    name: "PUBG Mobile",
    tagline: "Winner Winner Chicken Dinner",
    bg: "/mobile-legends.jpg",
    color: "#fbbf24",
  },
  {
    id: "genshin",
    name: "Genshin Impact",
    tagline: "Jelajahi Teyvat, Top Up Genesis Crystal",
    bg: "/mobile-legends.jpg",
    color: "#60a5fa",
    tag: "Baru",
  },
  {
    id: "honkai",
    name: "Honkai: Star Rail",
    tagline: "Naiki Astral Express, Jelajahi Bintang",
    bg: "/mobile-legends.jpg",
    color: "#06b6d4",
  },
  {
    id: "cod",
    name: "COD Mobile",
    tagline: "Call of Duty — Anywhere, Anytime",
    bg: "/mobile-legends.jpg",
    color: "#22c55e",
  },
];

export default function PopularGamesSection() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.25, 0.8, 0.25, 1] }}
      className="space-y-5"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <h2 className="font-heading font-bold text-xl text-foreground">
            Game Populer
          </h2>
          <span className="text-[10px] font-heading font-semibold text-primary bg-primary/10 px-2.5 py-0.5 rounded-full border border-primary/20">
            {games.length} Games
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => swiperRef.current?.slidePrev()}
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-secondary border border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
            aria-label="Prev"
          >
            <ArrowLeftIcon size={14} weight="bold" />
          </button>
          <button
            onClick={() => swiperRef.current?.slideNext()}
            className="w-8 h-8 flex items-center justify-center rounded-xl bg-secondary border border-border/60 text-muted-foreground hover:text-foreground hover:bg-muted transition-all duration-200"
            aria-label="Next"
          >
            <ArrowRightIcon size={14} weight="bold" />
          </button>
        </div>
      </div>

      {/* Cards Swiper */}
      <Swiper
        onSwiper={(s) => {
          swiperRef.current = s;
        }}
        slidesPerView="auto"
        spaceBetween={12}
        grabCursor
        className="overflow-visible!"
      >
        {games.map((game, i) => (
          <SwiperSlide key={game.id} style={{ width: "auto" }}>
            <motion.a
              href={`/games/${game.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="group relative flex flex-col justify-end w-48 sm:w-72 h-54 rounded-2xl overflow-hidden select-none"
            >
              {/* BG */}
              <img
                src={game.bg}
                alt={game.name}
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                loading="lazy"
              />

              {/* Overlays */}
              <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(135deg, ${game.color}40, transparent)`,
                }}
              />

              {/* Glass border on hover */}
              <div className="absolute inset-0 rounded-2xl border border-black/[0.08] dark:border-white/[0.04] group-hover:border-black/[0.15] dark:group-hover:border-white/[0.12] transition-all duration-500" />

              {/* Tag */}
              {game.tag && (
                <span
                  className="absolute top-3 left-3 z-10 text-[9px] font-heading font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white backdrop-blur-sm"
                  style={{
                    background: `${game.color}60`,
                    border: `1px solid ${game.color}40`,
                  }}
                >
                  {game.tag}
                </span>
              )}

              {/* Content */}
              <div className="relative z-10 p-4">
                <p className="font-heading font-bold text-base text-white leading-tight">
                  {game.name}
                </p>
                <p className="text-[11px] text-white/40 mt-1 line-clamp-1 translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                  {game.tagline}
                </p>

                {/* Hover CTA line */}
                <div
                  className="mt-3 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500"
                  style={{ background: game.color }}
                />
              </div>
            </motion.a>
          </SwiperSlide>
        ))}
      </Swiper>
    </motion.section>
  );
}
