import {
  ArrowLeftIcon,
  CheckCircleIcon,
  ClipboardIcon,
  CurrencyDollarIcon,
  GameControllerIcon,
  ReceiptIcon,
  UserCircleIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { Link, useParams } from "react-router";

// ── Dummy data ────────────────────────────────────────────────────────────────

const DUMMY_ORDER = {
  orderId: "PS20260406267124",
  note: "FreeFire x140 diamond/1689734094853933159 Reffid : 78542431",
  date: "2026-04-06 14:42:33",
  price: "Rp 19.950",
  adminFee: "Rp 160",
  uniqueCode: "Rp 311",
  total: "Rp 20.421",
  status: "success" as const,
  game: {
    name: "Free Fire",
    image: "/mobile-legends.jpg",
    accent: "#4ade80",
    product: "140 Diamond",
  },
  player: {
    nickname: "ESㅤㅤTEH..",
    id: "961641117",
  },
};

// ── Helpers ───────────────────────────────────────────────────────────────────

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);

  function copy(text: string, key: string) {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  }

  return { copied, copy };
}

// ── Sub-components ────────────────────────────────────────────────────────────

function SectionCard({
  icon: Icon,
  title,
  accent,
  children,
  delay = 0,
}: {
  icon: React.ElementType;
  title: string;
  accent: string;
  children: React.ReactNode;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.8, 0.25, 1] }}
      className="rounded-2xl border border-border/50 bg-card overflow-hidden"
    >
      {/* Card header */}
      <div
        className="flex items-center gap-2.5 px-5 py-3.5 border-b border-border/40"
        style={{ background: `${accent}08` }}
      >
        <div
          className="w-7 h-7 rounded-lg flex items-center justify-center"
          style={{ background: `${accent}18` }}
        >
          <Icon size={15} weight="fill" style={{ color: accent }} />
        </div>
        <span className="font-heading font-bold text-sm text-foreground">
          {title}
        </span>
      </div>
      {children}
    </motion.div>
  );
}

function DetailRow({
  label,
  value,
  mono = false,
  highlight = false,
  copyKey,
  onCopy,
  copied,
}: {
  label: string;
  value: string;
  mono?: boolean;
  highlight?: boolean;
  copyKey?: string;
  onCopy?: (text: string, key: string) => void;
  copied?: string | null;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-3 px-5 border-b border-border/30 last:border-0 group">
      <span className="text-xs text-muted-foreground shrink-0 pt-0.5">
        {label}
      </span>
      <div className="flex items-center gap-1.5 min-w-0">
        <span
          className={[
            "text-xs text-right break-all",
            mono ? "font-mono tracking-wide" : "font-heading font-semibold",
            highlight ? "text-primary font-bold" : "text-foreground",
          ].join(" ")}
        >
          {value}
        </span>
        {copyKey && onCopy && (
          <button
            onClick={() => onCopy(value, copyKey)}
            className="shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
            aria-label="Copy"
          >
            <AnimatePresence mode="wait">
              {copied === copyKey ? (
                <motion.span
                  key="check"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <CheckCircleIcon
                    size={13}
                    weight="fill"
                    className="text-green-500"
                  />
                </motion.span>
              ) : (
                <motion.span
                  key="clip"
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <ClipboardIcon
                    size={13}
                    weight="regular"
                    className="text-muted-foreground hover:text-foreground"
                  />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        )}
      </div>
    </div>
  );
}

function TotalRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between py-3 px-5 border-b border-border/30 last:border-0">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-xs font-heading font-semibold text-foreground">
        {value}
      </span>
    </div>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function OrderDetailPage() {
  const { orderId } = useParams();
  const { copied, copy } = useCopy();
  const order = DUMMY_ORDER;

  return (
    <div className="min-h-screen p-4 md:p-6 space-y-5 min-w-0 w-full overflow-x-hidden max-w-2xl mx-auto">
      {/* Back nav */}
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35 }}
      >
        <Link
          to="/orders"
          className="inline-flex items-center gap-1.5 text-xs font-heading font-semibold text-muted-foreground hover:text-foreground transition-colors duration-150"
        >
          <ArrowLeftIcon size={13} weight="bold" />
          Kembali ke Cek Pesanan
        </Link>
      </motion.div>

      {/* Success banner */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.8, 0.25, 1] }}
        className="relative rounded-3xl overflow-hidden px-6 py-8 md:px-8"
        style={{
          background:
            "linear-gradient(135deg, #052010 0%, #071a0f 50%, #06060a 100%)",
        }}
      >
        {/* Ambient glow */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at 80% 50%, #4ade8050, transparent 60%)",
          }}
        />
        {/* Grid */}
        <svg
          className="absolute inset-0 w-full h-full opacity-[0.04] pointer-events-none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <pattern
              id="detail-grid"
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
          <rect width="100%" height="100%" fill="url(#detail-grid)" />
        </svg>

        {/* Game image watermark */}
        <img
          src={order.game.image}
          alt=""
          aria-hidden
          className="absolute right-0 top-0 h-full w-40 object-cover opacity-10 pointer-events-none select-none"
          style={{
            maskImage: "linear-gradient(to left, black 0%, transparent 100%)",
          }}
        />

        <div className="relative z-10 flex items-center gap-4">
          {/* Check icon */}
          <div className="relative shrink-0">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-green-500/15 border border-green-500/30">
              <CheckCircleIcon
                size={30}
                weight="fill"
                className="text-green-400"
              />
            </div>
            {/* Ping */}
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-60" />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-400" />
            </span>
          </div>

          <div>
            <p className="text-[10px] font-heading font-bold uppercase tracking-[0.2em] text-green-400/70 mb-1">
              Transaksi Berhasil
            </p>
            <h1 className="font-heading font-bold text-xl md:text-2xl text-white leading-tight">
              Pesanan Telah Berhasil
            </h1>
            <p className="text-white/40 text-xs mt-1 max-w-xs leading-relaxed">
              Pesanan kamu telah berhasil diproses. Terima kasih telah top up di{" "}
              <span className="text-primary/80 font-semibold">Bocil Mayo</span>!
            </p>
          </div>
        </div>

        {/* Order ID chip */}
        <div className="relative z-10 mt-5 flex items-center gap-2">
          <span className="text-[10px] text-white/30 font-heading">
            Order ID
          </span>
          <button
            onClick={() => copy(order.orderId, "banner-id")}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white/80 bg-white/[0.07] hover:bg-white/[0.12] border border-white/[0.10] px-3 py-1 rounded-full transition-all duration-150"
          >
            {order.orderId}
            <AnimatePresence mode="wait">
              {copied === "banner-id" ? (
                <motion.span
                  key="c"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <CheckCircleIcon
                    size={11}
                    weight="fill"
                    className="text-green-400"
                  />
                </motion.span>
              ) : (
                <motion.span
                  key="n"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <ClipboardIcon size={11} weight="regular" />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </motion.div>

      {/* Game product card */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="relative rounded-2xl overflow-hidden border border-border/50 flex items-center gap-4 p-4"
        style={{ background: `${order.game.accent}0a` }}
      >
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at 0% 50%, ${order.game.accent}, transparent 70%)`,
          }}
        />
        {/* Game image */}
        <div className="relative shrink-0 w-16 h-16 rounded-xl overflow-hidden ring-1 ring-border/60">
          <img
            src={order.game.image}
            alt={order.game.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
        </div>
        {/* Info */}
        <div className="relative z-10 flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <GameControllerIcon
              size={12}
              weight="fill"
              style={{ color: order.game.accent }}
            />
            <span
              className="text-[10px] font-heading font-bold uppercase tracking-wider"
              style={{ color: order.game.accent }}
            >
              Detail Produk
            </span>
          </div>
          <p className="font-heading font-bold text-base text-foreground">
            {order.game.name}
          </p>
          <p className="text-sm text-muted-foreground mt-0.5">
            {order.game.product}
          </p>
        </div>
        {/* Accent line */}
        <div
          className="absolute left-0 top-0 bottom-0 w-0.5 rounded-full"
          style={{ background: order.game.accent }}
        />
      </motion.div>

      {/* Detail Pesanan */}
      <SectionCard
        icon={ReceiptIcon}
        title="Detail Pesanan"
        accent="#ff7797"
        delay={0.1}
      >
        <DetailRow
          label="Order ID"
          value={order.orderId}
          mono
          copyKey="order-id"
          onCopy={copy}
          copied={copied}
        />
        <DetailRow label="Catatan" value={order.note} mono />
        <DetailRow label="Tanggal Transaksi" value={order.date} mono />
      </SectionCard>

      {/* Detail Harga */}
      <SectionCard
        icon={CurrencyDollarIcon}
        title="Rincian Harga"
        accent="#f59e0b"
        delay={0.15}
      >
        <TotalRow label="Harga" value={order.price} />
        <TotalRow label="Biaya Admin" value={order.adminFee} />
        <TotalRow label="Kode Unik" value={order.uniqueCode} />
        {/* Total row */}
        <div className="flex items-center justify-between py-3.5 px-5 bg-primary/5 border-t border-primary/10">
          <span className="text-sm font-heading font-bold text-foreground">
            Total
          </span>
          <span className="text-sm font-heading font-bold text-primary">
            {order.total}
          </span>
        </div>
      </SectionCard>

      {/* Detail Player */}
      <SectionCard
        icon={UserCircleIcon}
        title="Detail Player"
        accent="#60a5fa"
        delay={0.2}
      >
        {order.player.nickname && (
          <DetailRow label="Nickname" value={order.player.nickname} mono />
        )}
        <DetailRow
          label="ID Player"
          value={order.player.id}
          mono
          copyKey="player-id"
          onCopy={copy}
          copied={copied}
        />
      </SectionCard>

      {/* Footer note */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.35 }}
        className="text-center text-[11px] text-muted-foreground/50 pb-4"
      >
        Simpan halaman ini sebagai bukti transaksi. &copy; 2026 Bocil Mayo
      </motion.p>
    </div>
  );
}
