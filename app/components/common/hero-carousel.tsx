import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Swiper as SwiperType } from "swiper";
import { Autoplay, EffectFade } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const slides = [
  {
    id: 1,
    game: "Mobile Legends",
    tagline: "Jadilah yang Terkuat di Land of Dawn",
    badge: "Paling Laris",
    image: "/mobile-legends.jpg",
    accent: "#c084fc",
  },
  {
    id: 2,
    game: "Free Fire",
    tagline: "Survive, Squad Up, and Dominate",
    badge: "Top Up Cepat",
    image: "/mobile-legends.jpg",
    accent: "#4ade80",
  },
  {
    id: 3,
    game: "PUBG Mobile",
    tagline: "Winner Winner Chicken Dinner",
    badge: "Best Seller",
    image: "/mobile-legends.jpg",
    accent: "#fbbf24",
  },
  {
    id: 4,
    game: "Genshin Impact",
    tagline: "Jelajahi Teyvat, Top Up Genesis Crystal",
    badge: "Hot Deal",
    image: "/mobile-legends.jpg",
    accent: "#60a5fa",
  },
];

export default function HeroCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const swiperRef = useRef<SwiperType | null>(null);
  const currentSlide = slides[activeIndex];

  return (
    <div className="relative w-full rounded-2xl overflow-hidden group/hero">
      {/* Ambient glow behind */}
      <div
        className="absolute -inset-4 rounded-3xl blur-3xl opacity-20 transition-colors duration-1000 -z-10"
        style={{ background: currentSlide.accent }}
      />

      <Swiper
        modules={[Autoplay, EffectFade]}
        effect="fade"
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop
        onSwiper={(s) => { swiperRef.current = s; }}
        onSlideChange={(s) => setActiveIndex(s.realIndex)}
        className="w-full aspect-[16/7] min-h-[260px] max-h-[380px]"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            <div className="relative w-full h-full">
              <img
                src={slide.image}
                alt={slide.game}
                className="absolute inset-0 w-full h-full object-cover scale-105 group-hover/hero:scale-100 transition-transform duration-[2s]"
                loading="lazy"
              />
              {/* Multi-layer overlay */}
              <div className="absolute inset-0 bg-linear-to-r from-black/90 via-black/40 to-transparent" />
              <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Floating content — animated per slide */}
      <div className="absolute inset-0 z-10 flex flex-col justify-end p-6 md:p-8 pb-14">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: [0.25, 0.8, 0.25, 1] }}
          >
            {/* Badge */}
            <span
              className="inline-flex items-center gap-1.5 text-[10px] font-heading font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-3 w-fit backdrop-blur-sm"
              style={{
                background: `${currentSlide.accent}20`,
                border: `1px solid ${currentSlide.accent}40`,
                color: currentSlide.accent,
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: currentSlide.accent }} />
              {currentSlide.badge}
            </span>

            {/* Title */}
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-white leading-[1.1] max-w-md">
              {currentSlide.game}
            </h2>

            {/* Tagline */}
            <p className="text-white/50 text-sm mt-2 font-sans max-w-sm">
              {currentSlide.tagline}
            </p>

            {/* CTA */}
            <button
              className="mt-5 w-fit px-6 py-2.5 rounded-full text-sm font-heading font-bold text-white transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-lg hover:shadow-primary/25"
              style={{
                background: `linear-gradient(135deg, ${currentSlide.accent}, ${currentSlide.accent}88)`,
              }}
            >
              Top Up Sekarang
            </button>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress bar indicator */}
      <div className="absolute bottom-4 left-6 md:left-8 z-10 flex items-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            aria-label={`Slide ${i + 1}`}
            onClick={() => swiperRef.current?.slideToLoop(i)}
            className="relative h-0.5 rounded-full overflow-hidden transition-all duration-500 cursor-pointer"
            style={{
              width: activeIndex === i ? "40px" : "20px",
              background: activeIndex === i ? "transparent" : "rgba(255,255,255,0.2)",
            }}
          >
            {activeIndex === i && (
              <>
                <span className="absolute inset-0 bg-white/20 rounded-full" />
                <span
                  className="absolute inset-y-0 left-0 rounded-full"
                  style={{
                    background: currentSlide.accent,
                    animation: "progress-fill 4s linear forwards",
                  }}
                />
              </>
            )}
          </button>
        ))}
      </div>

      <style>{`
        @keyframes progress-fill {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
}
