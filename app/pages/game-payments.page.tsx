import {
  ArrowLeftIcon,
  BankIcon,
  CheckCircleIcon,
  CreditCardIcon,
  LockIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  WalletIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { GAMES } from "~/data/games";
import {
  useCheckoutStore,
  type CheckoutPaymentMethod,
} from "~/stores/checkout.store";

// ── Dummy payment data ────────────────────────────────────────────────────────

const PAYMENT_METHODS: CheckoutPaymentMethod[] = [
  {
    id_method: 47,
    method: "QRIS",
    category: "Qris",
    image_url:
      "https://cdn.mayoblox.com/methods/74461bf161cef324-1772350222.png",
    code: "OTHER_QRIS",
    fee_flat: 0,
    fee_percent: "0.7",
  },
  {
    id_method: 46,
    method: "Gopay",
    category: "E-Wallet",
    image_url:
      "https://cdn.mayoblox.com/methods/d7a868298c016256-1772327841.png",
    code: "GOPAY",
    fee_flat: 0,
    fee_percent: "2",
  },
  {
    id_method: 34,
    method: "BNI Virtual Account",
    category: "Virtual Account",
    image_url:
      "https://cdn.mayoblox.com/methods/392fada9f18b3bd9-1772327783.png",
    code: "BNI_VA",
    fee_flat: 4000,
    fee_percent: "0",
  },
  {
    id_method: 35,
    method: "BRI Virtual Account",
    category: "Virtual Account",
    image_url:
      "https://cdn.mayoblox.com/methods/1ed3566fede1550f-1772327777.png",
    code: "BRI_VA",
    fee_flat: 4000,
    fee_percent: "0",
  },
  {
    id_method: 36,
    method: "Permata Bank Virtual Account",
    category: "Virtual Account",
    image_url:
      "https://cdn.mayoblox.com/methods/a6ae9f286c35c983-1772327768.png",
    code: "PERMATA_VA",
    fee_flat: 4000,
    fee_percent: "0",
  },
  {
    id_method: 37,
    method: "CIMB Niaga Virtual Account",
    category: "Virtual Account",
    image_url:
      "https://cdn.mayoblox.com/methods/8035131c32a80d43-1772327747.png",
    code: "CIMB_VA",
    fee_flat: 4000,
    fee_percent: "0",
  },
  {
    id_method: 40,
    method: "BSI Virtual Account",
    category: "Virtual Account",
    image_url:
      "https://cdn.mayoblox.com/methods/ae9183ced1b60550-1772327724.png",
    code: "BSI_VA",
    fee_flat: 4000,
    fee_percent: "0",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

const CATEGORY_ORDER = ["Qris", "E-Wallet", "Virtual Account"];

const CATEGORY_META: Record<
  string,
  { label: string; icon: React.ElementType; color: string }
> = {
  Qris: { label: "QRIS", icon: QrCodeIcon, color: "#6366f1" },
  "E-Wallet": { label: "E-Wallet", icon: WalletIcon, color: "#22c55e" },
  "Virtual Account": {
    label: "Virtual Account",
    icon: BankIcon,
    color: "#f59e0b",
  },
};

function formatFee(method: CheckoutPaymentMethod, basePrice: number): string {
  const flat = method.fee_flat;
  const pct = parseFloat(method.fee_percent);
  if (flat > 0) return `+Rp ${flat.toLocaleString("id-ID")}`;
  if (pct > 0) {
    const amount = Math.ceil((basePrice * pct) / 100);
    return `+Rp ${amount.toLocaleString("id-ID")} (${pct}%)`;
  }
  return "Gratis";
}

function calcTotal(method: CheckoutPaymentMethod, basePrice: number): number {
  const flat = method.fee_flat;
  const pct = parseFloat(method.fee_percent);
  return basePrice + flat + Math.ceil((basePrice * pct) / 100);
}

function formatRp(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

// ── Payment Method Card ───────────────────────────────────────────────────────

function PaymentCard({
  method,
  accent,
  selected,
  onSelect,
  basePrice,
  index,
}: {
  method: CheckoutPaymentMethod;
  accent: string;
  selected: boolean;
  onSelect: () => void;
  basePrice: number;
  index: number;
}) {
  const fee = formatFee(method, basePrice);
  const isFree = fee === "Gratis";

  return (
    <motion.button
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25, delay: index * 0.04, ease: "easeOut" }}
      onClick={onSelect}
      className={`
        relative w-full text-left rounded-2xl border p-3.5 flex items-center gap-3
        transition-all duration-200 focus:outline-none active:scale-[0.98]
        ${
          selected
            ? "bg-card border-transparent"
            : "bg-card/60 border-border/40 hover:border-border/70 hover:bg-card"
        }
      `}
      style={
        selected
          ? {
              borderColor: `${accent}60`,
              boxShadow: `0 0 0 1.5px ${accent}40, 0 6px 20px ${accent}15`,
            }
          : {}
      }
    >
      {/* Logo */}
      <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center shrink-0 overflow-hidden border border-border/20">
        <img
          src={method.image_url}
          alt={method.method}
          className="w-8 h-8 object-contain"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = "none";
          }}
        />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-heading font-semibold text-foreground leading-tight truncate">
          {method.method}
        </p>
        <p
          className={`text-[11px] font-mono mt-0.5 ${isFree ? "text-emerald-500" : "text-muted-foreground"}`}
        >
          {isFree ? "✓ Tanpa biaya tambahan" : `Biaya: ${fee}`}
        </p>
      </div>

      {/* Checkmark */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="shrink-0"
          >
            <CheckCircleIcon
              size={20}
              weight="fill"
              style={{ color: accent }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Selected bg tint */}
      {selected && (
        <div
          className="absolute inset-0 rounded-2xl opacity-[0.04] pointer-events-none"
          style={{ background: accent }}
        />
      )}
    </motion.button>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function GamePaymentsPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const game = GAMES.find((g) => g.id === gameId);

  const { product, setGame, setProduct, setPaymentMethod } = useCheckoutStore();
  const [selected, setSelected] = useState<CheckoutPaymentMethod | null>(null);

  // Group methods by category in defined order
  const grouped = useMemo(() => {
    const map: Record<string, CheckoutPaymentMethod[]> = {};
    for (const m of PAYMENT_METHODS) {
      if (!map[m.category]) map[m.category] = [];
      map[m.category].push(m);
    }
    return CATEGORY_ORDER.filter((c) => map[c]).map((cat) => ({
      cat,
      methods: map[cat],
    }));
  }, []);

  if (!game) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-muted-foreground">
        <p className="text-sm">Game tidak ditemukan.</p>
        <Link to="/games" className="text-sm text-primary underline">
          Kembali ke daftar game
        </Link>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center px-4">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center border"
          style={{
            background: `${game.accent}10`,
            borderColor: `${game.accent}30`,
          }}
        >
          <CreditCardIcon
            size={22}
            weight="fill"
            style={{ color: game.accent }}
          />
        </div>
        <div>
          <p className="font-heading font-bold text-foreground">
            Belum ada produk dipilih
          </p>
          <p className="text-sm text-muted-foreground mt-1">
            Silakan pilih produk terlebih dahulu.
          </p>
        </div>
        <Link
          to={`/games/${gameId}/products`}
          className="text-sm font-heading font-semibold text-primary underline"
        >
          Pilih Produk
        </Link>
      </div>
    );
  }

  const basePrice = product.priceRaw;
  const totalPrice = selected ? calcTotal(selected, basePrice) : basePrice;

  function handleConfirm() {
    if (!selected || !game) return;
    setGame({
      id: game.id,
      name: game.name,
      image: game.image,
      accent: game.accent,
    });
    setProduct(product!);
    setPaymentMethod(selected);
    // navigate to next step (confirmation page - to be built)
    navigate(`/games/${gameId}/confirm`);
  }

  let cardIndex = 0;

  return (
    <div className="min-w-0 w-full overflow-x-hidden pb-36">
      {/* ── Top bar ──────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={game.image}
            alt=""
            className="w-full h-full object-cover scale-110 blur-2xl opacity-20"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/70 via-background/85 to-background" />
        </div>
        <div className="relative z-10 px-4 md:px-6 pt-4 pb-5">
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              to={`/games/${gameId}/player-data`}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeftIcon size={13} weight="bold" />
              Kembali isi data akun
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
            className="flex items-center gap-3"
          >
            <div
              className="w-10 h-10 rounded-xl overflow-hidden border shrink-0"
              style={{ borderColor: `${game.accent}40` }}
            >
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <p className="text-xs text-muted-foreground font-heading">
                {game.name}
              </p>
              <h1 className="font-heading font-bold text-lg text-foreground leading-tight">
                Pilih Pembayaran
              </h1>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="px-4 md:px-6 mt-2 space-y-5">
        {/* ── Payment methods by category ───────────────────────────────── */}
        {grouped.map(({ cat, methods }) => {
          const meta = CATEGORY_META[cat];
          const Icon = meta?.icon ?? CreditCardIcon;
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.15 }}
              className="space-y-2.5"
            >
              {/* Category label */}
              <div className="flex items-center gap-2">
                <div
                  className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                  style={{ background: `${meta?.color ?? game.accent}18` }}
                >
                  <Icon
                    size={13}
                    weight="fill"
                    style={{ color: meta?.color ?? game.accent }}
                  />
                </div>
                <p className="text-xs font-heading font-bold text-foreground/70 uppercase tracking-wider">
                  {meta?.label ?? cat}
                </p>
              </div>

              {/* Cards */}
              <div className="space-y-2">
                {methods.map((m) => (
                  <PaymentCard
                    key={m.id_method}
                    method={m}
                    accent={game.accent}
                    selected={selected?.id_method === m.id_method}
                    onSelect={() =>
                      setSelected(
                        selected?.id_method === m.id_method ? null : m,
                      )
                    }
                    basePrice={basePrice}
                    index={cardIndex++}
                  />
                ))}
              </div>
            </motion.div>
          );
        })}

        {/* ── Security note ─────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex items-center gap-2.5 rounded-xl bg-secondary/30 border border-border/30 px-4 py-3"
        >
          <ShieldCheckIcon
            size={14}
            weight="fill"
            className="text-emerald-500 shrink-0"
          />
          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Pembayaran diproses dengan aman melalui enkripsi SSL 256-bit.
          </p>
          <LockIcon
            size={12}
            weight="fill"
            className="text-muted-foreground/40 shrink-0 ml-auto"
          />
        </motion.div>
      </div>

      {/* ── Sticky bottom confirm bar ──────────────────────────────────────── */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ type: "spring", stiffness: 280, damping: 28 }}
            className="fixed bottom-4 left-0 right-0 z-50 px-4 md:px-6"
          >
            <div
              className="max-w-2xl mx-auto rounded-2xl border p-4 flex items-center gap-4 shadow-2xl backdrop-blur-md"
              style={{
                background: `color-mix(in srgb, var(--color-card) 92%, ${game.accent} 8%)`,
                borderColor: `${game.accent}40`,
                boxShadow: `0 16px 48px ${game.accent}25`,
              }}
            >
              {/* Method info */}
              <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center shrink-0 border border-border/20 overflow-hidden">
                <img
                  src={selected.image_url}
                  alt={selected.method}
                  className="w-7 h-7 object-contain"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-muted-foreground font-heading font-semibold uppercase tracking-wider">
                  Bayar via
                </p>
                <p className="text-sm font-heading font-bold text-foreground truncate">
                  {selected.method}
                </p>
              </div>

              {/* Total + CTA */}
              <div className="flex flex-col items-end gap-2 shrink-0">
                <p
                  className="font-heading font-bold text-base"
                  style={{ color: game.accent }}
                >
                  {formatRp(totalPrice)}
                </p>
                <button
                  onClick={handleConfirm}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-heading font-bold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.97]"
                  style={{
                    background: game.accent,
                    boxShadow: `0 4px 20px ${game.accent}50`,
                  }}
                >
                  <CreditCardIcon size={15} weight="fill" />
                  Pilih Pembayaran
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
