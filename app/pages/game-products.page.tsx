import {
  ArrowLeftIcon,
  CheckCircleIcon,
  CrownIcon,
  DiamondIcon,
  IdentificationCardIcon,
  InfoIcon,
  StarIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { GAMES } from "~/data/games";
import { useCheckoutStore } from "~/stores/checkout.store";

// ── Types ─────────────────────────────────────────────────────────────────────

interface Product {
  id: string;
  name: string;
  bonus?: string;
  price: string;
  priceRaw: number;
  isPopular?: boolean;
}

interface ProductCategory {
  id: string;
  label: string;
  icon: React.ElementType;
  products: Product[];
}

// ── Dummy Data ────────────────────────────────────────────────────────────────

const GAME_PRODUCTS: Record<string, ProductCategory[]> = {
  "mobile-legends": [
    {
      id: "membership",
      label: "Membership",
      icon: CrownIcon,
      products: [
        {
          id: "wdp",
          name: "Weekly Diamond Pass",
          price: "Rp 28.560",
          priceRaw: 28560,
          isPopular: true,
        },
        {
          id: "wdp-slow",
          name: "Weekly Diamond Pass (SLOW)",
          price: "Rp 29.398",
          priceRaw: 29398,
        },
        {
          id: "wdp-3x",
          name: "Weekly Diamond Pass 3X",
          price: "Rp 86.400",
          priceRaw: 86400,
        },
      ],
    },
    {
      id: "diamonds",
      label: "Diamonds",
      icon: DiamondIcon,
      products: [
        {
          id: "d85",
          name: "85 Diamond",
          bonus: "77 + 8 Bonus",
          price: "Rp 22.500",
          priceRaw: 22500,
        },
        {
          id: "d148",
          name: "148 Diamond",
          bonus: "134 + 14 Bonus",
          price: "Rp 39.000",
          priceRaw: 39000,
        },
        {
          id: "d170",
          name: "170 Diamond",
          bonus: "154 + 16 Bonus",
          price: "Rp 44.000",
          priceRaw: 44000,
        },
        {
          id: "d222",
          name: "222 Diamond",
          bonus: "200 + 22 Bonus",
          price: "Rp 59.000",
          priceRaw: 59000,
          isPopular: true,
        },
        {
          id: "d257",
          name: "257 Diamond",
          bonus: "234 + 23 Bonus",
          price: "Rp 69.000",
          priceRaw: 69000,
        },
        {
          id: "d344",
          name: "344 Diamond",
          bonus: "312 + 32 Bonus",
          price: "Rp 91.800",
          priceRaw: 91800,
        },
        {
          id: "d514",
          name: "514 Diamond",
          bonus: "468 + 46 Bonus",
          price: "Rp 137.300",
          priceRaw: 137300,
          isPopular: true,
        },
        {
          id: "d706",
          name: "706 Diamond",
          bonus: "625 + 81 Bonus",
          price: "Rp 184.600",
          priceRaw: 184600,
        },
        {
          id: "d963",
          name: "963 Diamond",
          bonus: "859 + 104 Bonus",
          price: "Rp 245.300",
          priceRaw: 245300,
        },
        {
          id: "d1050",
          name: "1050 Diamond",
          bonus: "937 + 113 Bonus",
          price: "Rp 268.000",
          priceRaw: 268000,
        },
        {
          id: "d1412",
          name: "1412 Diamond",
          bonus: "1250 + 162 Bonus",
          price: "Rp 375.900",
          priceRaw: 375900,
        },
        {
          id: "d2195",
          name: "2195 Diamond",
          bonus: "1860 + 335 Bonus",
          price: "Rp 551.250",
          priceRaw: 551250,
        },
      ],
    },
  ],
};

// ── Product Card ──────────────────────────────────────────────────────────────

function ProductCard({
  product,
  accent,
  selected,
  onSelect,
  index,
}: {
  product: Product;
  accent: string;
  selected: boolean;
  onSelect: () => void;
  index: number;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: "easeOut" }}
      onClick={onSelect}
      className={`
        relative w-full text-left rounded-2xl border p-3.5 transition-all duration-200 group
        focus:outline-none active:scale-[0.97]
        ${
          selected
            ? "bg-card border-transparent shadow-lg"
            : "bg-card/60 border-border/40 hover:border-border/70 hover:bg-card"
        }
      `}
      style={
        selected
          ? {
              borderColor: `${accent}60`,
              boxShadow: `0 0 0 1.5px ${accent}40, 0 8px 24px ${accent}18`,
            }
          : {}
      }
    >
      {/* Popular badge */}
      {product.isPopular && (
        <span
          className="absolute -top-2.5 left-3 inline-flex items-center gap-1 text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white"
          style={{ background: accent }}
        >
          <StarIcon size={8} weight="fill" />
          Populer
        </span>
      )}

      {/* Selected checkmark */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className="absolute top-2.5 right-2.5"
          >
            <CheckCircleIcon
              size={18}
              weight="fill"
              style={{ color: accent }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content */}
      <div className="flex flex-col gap-1 pr-5">
        <p className="text-sm font-heading font-semibold text-foreground leading-snug line-clamp-2">
          {product.name}
        </p>
        {product.bonus && (
          <p className="text-[11px] text-muted-foreground font-mono">
            {product.bonus}
          </p>
        )}
        <p
          className="mt-1 text-sm font-heading font-bold"
          style={{ color: accent }}
        >
          {product.price}
        </p>
      </div>

      {/* Selected glow bg */}
      {selected && (
        <div
          className="absolute inset-0 rounded-2xl opacity-5 pointer-events-none"
          style={{ background: accent }}
        />
      )}
    </motion.button>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function GameProductsPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const { setGame, setProduct } = useCheckoutStore();
  const game = GAMES.find((g) => g.id === gameId);
  const categories: ProductCategory[] | null = gameId
    ? (GAME_PRODUCTS[gameId] ?? null)
    : null;

  const [activeCat, setActiveCat] = useState<string>(categories?.[0]?.id ?? "");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const activeCategory = useMemo(
    () => categories?.find((c: ProductCategory) => c.id === activeCat),
    [categories, activeCat],
  );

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

  return (
    <div className="min-w-0 w-full overflow-x-hidden pb-36">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="relative overflow-hidden rounded-xl">
        {/* BG image blur */}
        <div className="absolute inset-0 z-0">
          <img
            src={game.image}
            alt=""
            className="w-full h-full object-cover scale-110 blur-xl opacity-30"
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/60 via-background/80 to-background" />
          <div
            className="absolute inset-0 opacity-20"
            style={{
              background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${game.accent}40, transparent)`,
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 px-4 md:px-6 pt-4 pb-6">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link
              to="/games"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeftIcon size={13} weight="bold" />
              Semua Game
            </Link>
          </motion.div>

          {/* Game identity */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
            className="flex items-center gap-4"
          >
            <div
              className="relative w-16 h-16 md:w-20 md:h-20 rounded-2xl overflow-hidden border-2 shadow-2xl shrink-0"
              style={{
                borderColor: `${game.accent}50`,
                boxShadow: `0 8px 32px ${game.accent}30`,
              }}
            >
              <img
                src={game.image}
                alt={game.name}
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  background: `linear-gradient(135deg, ${game.accent}, transparent)`,
                }}
              />
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                {game.isHot && (
                  <span className="text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white bg-[#ff443380] border border-[#ff443340]">
                    🔥 Hot
                  </span>
                )}
                {game.isNew && (
                  <span className="text-[9px] font-heading font-bold uppercase tracking-wider px-2 py-0.5 rounded-full text-white bg-[#22c55e60] border border-[#22c55e30]">
                    ✦ Baru
                  </span>
                )}
              </div>
              <h1 className="font-heading font-bold text-xl md:text-2xl text-foreground leading-tight">
                {game.name}
              </h1>
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <StarIcon
                    size={11}
                    weight="fill"
                    style={{ color: game.accent }}
                  />
                  {game.rating}
                </span>
                <span className="w-px h-3 bg-border/60" />
                <span>Mulai dari {game.startingPrice}</span>
                <span className="w-px h-3 bg-border/60" />
                <span className="flex items-center gap-1">
                  <IdentificationCardIcon size={11} weight="fill" />
                  {game.sales} terjual
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Body ─────────────────────────────────────────────────────────── */}
      <div className="px-4 md:px-6 mt-2 space-y-5">
        {/* Info banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex items-start gap-3 rounded-xl border border-border/40 bg-secondary/30 px-4 py-3"
        >
          <InfoIcon
            size={15}
            weight="fill"
            className="text-muted-foreground mt-0.5 shrink-0"
          />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Top Up {game.name} hanya dalam hitungan detik! Pilih nominal yang
            ingin kamu beli, lalu ikuti langkah selanjutnya.
          </p>
        </motion.div>

        {/* Category tabs */}
        {categories ? (
          <>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="flex gap-2 overflow-x-auto pb-0.5 no-scrollbar"
            >
              {categories.map((cat) => {
                const Icon = cat.icon;
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCat(cat.id);
                      setSelectedProduct(null);
                    }}
                    className={`
                      shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-heading font-semibold
                      transition-all duration-200 border
                      ${
                        active
                          ? "text-white border-transparent shadow-md"
                          : "bg-secondary/50 text-muted-foreground border-border/40 hover:bg-secondary hover:text-foreground"
                      }
                    `}
                    style={
                      active
                        ? {
                            background: game.accent,
                            boxShadow: `0 4px 16px ${game.accent}40`,
                          }
                        : {}
                    }
                  >
                    <Icon size={14} weight={active ? "fill" : "regular"} />
                    {cat.label}
                  </button>
                );
              })}
            </motion.div>

            {/* Product grid */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCat}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="grid grid-cols-2 md:grid-cols-3 gap-3"
              >
                {activeCategory?.products.map((product: Product, i: number) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    accent={game.accent}
                    selected={selectedProduct?.id === product.id}
                    onSelect={() =>
                      setSelectedProduct(
                        selectedProduct?.id === product.id ? null : product,
                      )
                    }
                    index={i}
                  />
                ))}
              </motion.div>
            </AnimatePresence>
          </>
        ) : (
          // Coming soon state for games without product data
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center py-20 gap-3 text-center"
          >
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center border"
              style={{
                background: `${game.accent}10`,
                borderColor: `${game.accent}30`,
              }}
            >
              <DiamondIcon
                size={24}
                weight="fill"
                style={{ color: game.accent }}
              />
            </div>
            <p className="font-heading font-bold text-foreground">
              Segera Hadir
            </p>
            <p className="text-sm text-muted-foreground max-w-xs">
              Produk untuk {game.name} sedang dalam persiapan. Pantau terus!
            </p>
          </motion.div>
        )}
      </div>

      {/* ── Sticky bottom buy panel ───────────────────────────────────────── */}
      <AnimatePresence>
        {selectedProduct && (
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
              {/* Product info */}
              <div className="flex-1 min-w-0">
                <p className="text-[11px] text-muted-foreground font-heading font-semibold uppercase tracking-wider">
                  Dipilih
                </p>
                <p className="text-sm font-heading font-bold text-foreground truncate">
                  {selectedProduct.name}
                </p>
                {selectedProduct.bonus && (
                  <p className="text-[11px] text-muted-foreground font-mono">
                    {selectedProduct.bonus}
                  </p>
                )}
              </div>

              {/* Price + CTA */}
              <div className="flex flex-col items-end gap-2 shrink-0">
                <p
                  className="font-heading font-bold text-base"
                  style={{ color: game.accent }}
                >
                  {selectedProduct.price}
                </p>
                <button
                  onClick={() => {
                    if (!selectedProduct) return;
                    setGame({
                      id: game.id,
                      name: game.name,
                      image: game.image,
                      accent: game.accent,
                    });
                    setProduct(selectedProduct);
                    navigate(`/games/${gameId}/player-data`);
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-heading font-bold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.97]"
                  style={{
                    background: game.accent,
                    boxShadow: `0 4px 20px ${game.accent}50`,
                  }}
                >
                  <IdentificationCardIcon size={15} weight="fill" />
                  Lanjut Isi Data Akun
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
