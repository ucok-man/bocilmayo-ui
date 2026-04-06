import {
  CreditCardIcon,
  CurrencyDollarIcon,
  GiftIcon,
  LightningIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const reasons = [
  {
    icon: CurrencyDollarIcon,
    title: "Harga Termurah",
    desc: "Bocil Mayo selalu memberikan produk berkualitas baik dengan harga termurah untuk seluruh games yang tersedia.",
    color: "#f59e0b",
  },
  {
    icon: CreditCardIcon,
    title: "Metode Pembayaran Terbaik",
    desc: "Begitu banyak pilihan pembayaran mulai dari e-wallet, transfer bank, hingga convenience store terdekat.",
    color: "#60a5fa",
  },
  {
    icon: GiftIcon,
    title: "Banyak Promosi Menarik",
    desc: "Bocil Mayo selalu memberikan penawaran menarik, hingga diskon eksklusif, untuk pengguna setia.",
    color: "#ff7797",
  },
  {
    icon: LightningIcon,
    title: "Pengiriman Instant",
    desc: "Pesanan kamu akan langsung diproses secara cepat & instant begitu pembayaran selesai.",
    color: "#4ade80",
  },
];

const gameLogos = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  src: `https://bocilmayo.com/assets/images/games/home/${i + 1}.png`,
}));

const TABS = [
  { id: "why", label: "Mengapa Kami?" },
  { id: "services", label: "Layanan Kami" },
];

const slideVariants = {
  enter: (dir: number) => ({ opacity: 0, x: dir * 40 }),
  center: { opacity: 1, x: 0 },
  exit: (dir: number) => ({ opacity: 0, x: dir * -40 }),
};

export default function WhyUsSection() {
  const [activeTab, setActiveTab] = useState<"why" | "services">("why");
  const [direction, setDirection] = useState(1);

  function switchTab(tab: "why" | "services") {
    setDirection(tab === "services" ? 1 : -1);
    setActiveTab(tab);
  }

  return (
    <section className="relative rounded-3xl overflow-hidden border border-border/40 dark:border-transparent bg-linear-to-br from-primary/[0.04] via-purple-500/[0.03] to-violet-500/[0.02] dark:from-[#0f0a14] dark:via-[#140a1a] dark:to-[#180a20]">
      {/* Ambient blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 right-0 w-72 h-72 rounded-full opacity-10 dark:opacity-20 blur-3xl"
          style={{
            background: "radial-gradient(circle, #ff779740, transparent 70%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-64 h-64 rounded-full opacity-8 dark:opacity-15 blur-3xl"
          style={{
            background: "radial-gradient(circle, #7c3aed40, transparent 70%)",
          }}
        />
      </div>

      {/* ── Tab switcher ─────────────────────────────────────────── */}
      <div className="relative z-10 flex items-center gap-1 p-2 w-fit mx-6 mt-6 rounded-2xl bg-black/[0.04] dark:bg-white/[0.04] border border-border/30">
        {TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => switchTab(tab.id as "why" | "services")}
              className="relative h-8 px-5 rounded-xl text-xs font-heading font-semibold transition-colors duration-200"
            >
              {isActive && (
                <motion.span
                  layoutId="why-us-tab-pill"
                  className="absolute inset-0 rounded-xl bg-primary shadow-sm shadow-primary/30"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span
                className={`relative z-10 transition-colors duration-200 ${isActive ? "text-white" : "text-muted-foreground hover:text-foreground"}`}
              >
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Sliding content ──────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        <AnimatePresence mode="wait" custom={direction}>
          {activeTab === "why" ? (
            <motion.div
              key="why"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 0.8, 0.25, 1] }}
              className="p-6 md:p-10 pt-5 md:pt-6"
            >
              <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start">
                {/* Left heading */}
                <div className="lg:w-72 xl:w-80 shrink-0 space-y-4">
                  <span className="inline-block text-[10px] font-heading font-bold tracking-[0.2em] uppercase text-primary/80 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                    Kenapa Bocil Mayo?
                  </span>
                  <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground leading-tight">
                    Mengapa Harus <span className="text-primary">Top Up</span>{" "}
                    Games Kamu di Sini?
                  </h2>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    Cari tau apa yang buat kamu harus top up game kamu di Bocil
                    Mayo.
                  </p>
                  <div className="flex gap-1.5 pt-2">
                    {[...Array(4)].map((_, i) => (
                      <span
                        key={i}
                        className="block w-1.5 h-1.5 rounded-full"
                        style={{ background: i === 0 ? "#ff7797" : undefined }}
                      >
                        {i > 0 && (
                          <span className="block w-full h-full rounded-full bg-foreground/10" />
                        )}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Right cards */}
                <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {reasons.map(({ icon: Icon, title, desc, color }, i) => (
                    <div
                      key={title}
                      className="group relative p-5 rounded-2xl border border-border/50 dark:border-white/8 bg-card dark:bg-white/4 hover:bg-muted dark:hover:bg-white/8 hover:border-border dark:hover:border-white/15 overflow-hidden transition-all duration-300 cursor-default"
                    >
                      <span className="absolute right-3 bottom-1 font-heading font-black text-[72px] leading-none text-foreground/[0.03] dark:text-white/4 select-none pointer-events-none">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div
                        className="w-6 h-0.5 rounded-full mb-4 transition-all duration-300 group-hover:w-10"
                        style={{ background: color }}
                      />
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-105"
                        style={{ background: `${color}18` }}
                      >
                        <Icon size={20} weight="fill" style={{ color }} />
                      </div>
                      <h3 className="font-heading font-bold text-sm text-foreground mb-1.5 leading-tight">
                        {title}
                      </h3>
                      <p className="text-[12px] text-muted-foreground leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="services"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.35, ease: [0.25, 0.8, 0.25, 1] }}
              className="p-6 md:p-10 pt-5 md:pt-6"
            >
              {/* Heading */}
              <div className="text-center mb-8 space-y-3">
                <span className="inline-block text-[10px] font-heading font-bold tracking-[0.2em] uppercase text-primary/80 bg-primary/10 border border-primary/20 px-3 py-1 rounded-full">
                  Layanan Bocil Mayo
                </span>
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground leading-tight">
                  Terintegrasi dengan{" "}
                  <span className="bg-linear-to-r from-primary to-[#c850c0] bg-clip-text text-transparent">
                    50+ Game
                  </span>
                </h2>
                <p className="text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
                  Bocil Mayo memiliki provider game berkualitas yang
                  terintegrasi dengan lebih dari{" "}
                  <span className="text-primary font-semibold">50 game</span>{" "}
                  dan total{" "}
                  <span className="text-primary font-semibold">
                    +1000 produk
                  </span>
                </p>
              </div>

              {/* Game logo grid */}
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-3 max-w-3xl mx-auto">
                {gameLogos.map(({ id, src }, i) => (
                  <motion.div
                    key={id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{
                      duration: 0.3,
                      delay: i * 0.04,
                      ease: "easeOut",
                    }}
                    className="group relative aspect-square rounded-2xl overflow-hidden border border-border/40 dark:border-white/[0.06] bg-card dark:bg-white/[0.03] hover:border-primary/40 hover:bg-primary/[0.04] dark:hover:border-primary/30 dark:hover:bg-white/[0.06] transition-all duration-300 cursor-pointer"
                  >
                    {/* Glow on hover */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"
                      style={{
                        background:
                          "radial-gradient(circle at 50% 50%, #ff779710, transparent 70%)",
                      }}
                    />

                    <img
                      src={src}
                      alt={`Game ${id}`}
                      className="w-full h-full object-contain p-2.5 transition-transform duration-500 group-hover:scale-110"
                      loading="lazy"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display =
                          "none";
                      }}
                    />

                    {/* Bottom accent line on hover */}
                    <div className="absolute bottom-0 left-0 h-0.5 w-0 group-hover:w-full rounded-full transition-all duration-500 bg-primary" />
                  </motion.div>
                ))}

                {/* "And more" card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: gameLogos.length * 0.04 }}
                  className="aspect-square rounded-2xl border border-dashed border-primary/30 bg-primary/[0.03] flex flex-col items-center justify-center gap-1 cursor-pointer hover:bg-primary/[0.06] hover:border-primary/50 transition-all duration-300 group"
                >
                  <span className="font-heading font-black text-lg text-primary leading-none">
                    +38
                  </span>
                  <span className="text-[9px] font-heading font-semibold text-muted-foreground group-hover:text-primary transition-colors duration-200 text-center leading-tight">
                    Game
                    <br />
                    Lainnya
                  </span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── Dot indicator ────────────────────────────────────────── */}
      <div className="relative z-10 flex justify-center gap-1.5 pb-6">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => switchTab(tab.id as "why" | "services")}
            className="transition-all duration-300 rounded-full"
            style={{
              width: activeTab === tab.id ? 20 : 6,
              height: 6,
              background: activeTab === tab.id ? "#ff7797" : "currentColor",
              opacity: activeTab === tab.id ? 1 : 0.2,
            }}
            aria-label={tab.label}
          />
        ))}
      </div>
    </section>
  );
}
