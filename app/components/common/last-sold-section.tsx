import { motion } from "framer-motion";

const lastSoldItems = [
  {
    orderId: "#BM-8821",
    game: "Mobile Legends",
    produk: "Weekly Diamond Pass",
    avatar: "/mobile-legends.jpg",
    time: "2 min",
  },
  {
    orderId: "#BM-8820",
    game: "Free Fire",
    produk: "500 Diamonds",
    avatar: "/mobile-legends.jpg",
    time: "5 min",
  },
  {
    orderId: "#BM-8819",
    game: "PUBG Mobile",
    produk: "60 UC",
    avatar: "/mobile-legends.jpg",
    time: "9 min",
  },
];

export default function LastSoldSection() {
  return (
    <div className="flex flex-col h-full rounded-2xl border border-border/60 bg-card p-4">
      {/* Header */}
      <div className="flex items-center gap-2.5 mb-4">
        <h2 className="font-heading font-bold text-sm text-foreground">
          Terakhir Terjual
        </h2>
        <span className="flex items-center gap-1.5 text-[10px] text-primary font-semibold">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-primary" />
          </span>
        </span>
      </div>

      {/* Cards */}
      <div className="flex flex-col gap-2 overflow-y-auto">
        {lastSoldItems.map((item, idx) => (
          <motion.div
            key={item.orderId}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="flex items-center gap-3 p-2.5 rounded-xl bg-muted/40 border border-border/40 hover:bg-muted hover:border-border/80 transition-all duration-300 group"
          >
            {/* Avatar */}
            <div className="shrink-0 w-9 h-9 rounded-lg overflow-hidden ring-1 ring-border/60">
              <img
                src={item.avatar}
                alt={item.game}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="font-heading font-semibold text-xs text-foreground truncate leading-tight">
                {item.game}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {item.produk}
              </p>
            </div>

            {/* Time */}
            <span className="shrink-0 text-[9px] font-mono text-muted-foreground/50 tabular-nums">
              {item.time}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
