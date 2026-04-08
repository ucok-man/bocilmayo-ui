import {
  DiscordLogoIcon,
  GameControllerIcon,
  HouseIcon,
  InstagramLogoIcon,
  LockSimpleIcon,
  PackageIcon,
  QuestionIcon,
  ShieldCheckIcon,
  TelegramLogoIcon,
} from "@phosphor-icons/react";
import { motion } from "framer-motion";
import { Link } from "react-router";
import { GAMES } from "~/data/games";

// ── Data ──────────────────────────────────────────────────────────────────────

const PAYMENT_METHODS = [
  {
    name: "QRIS",
    logo: "https://cdn.mayoblox.com/methods/74461bf161cef324-1772350222.png",
  },
  {
    name: "GoPay",
    logo: "https://cdn.mayoblox.com/methods/d7a868298c016256-1772327841.png",
  },
  {
    name: "BNI VA",
    logo: "https://cdn.mayoblox.com/methods/392fada9f18b3bd9-1772327783.png",
  },
  {
    name: "BRI VA",
    logo: "https://cdn.mayoblox.com/methods/1ed3566fede1550f-1772327777.png",
  },
  {
    name: "Permata VA",
    logo: "https://cdn.mayoblox.com/methods/a6ae9f286c35c983-1772327768.png",
  },
  {
    name: "CIMB VA",
    logo: "https://cdn.mayoblox.com/methods/8035131c32a80d43-1772327747.png",
  },
  {
    name: "BSI VA",
    logo: "https://cdn.mayoblox.com/methods/ae9183ced1b60550-1772327724.png",
  },
];

const PAGE_LINKS = [
  { label: "Bantuan", href: "#", icon: QuestionIcon },
  { label: "Pertanyaan Umum", href: "#", icon: QuestionIcon },
  { label: "Kebijakan Privasi", href: "#", icon: LockSimpleIcon },
  { label: "Syarat & Ketentuan", href: "#", icon: ShieldCheckIcon },
];

const QUICK_LINKS = [
  { label: "Home", href: "/", icon: HouseIcon },
  { label: "Semua Game", href: "/games", icon: GameControllerIcon },
  { label: "Cek Pesanan", href: "/orders", icon: PackageIcon },
];

const SOCIALS = [
  {
    icon: InstagramLogoIcon,
    href: "https://instagram.com/storepanya",
    label: "Instagram",
    hoverClass:
      "hover:text-[#e1306c] hover:border-[#e1306c]/30 hover:bg-[#e1306c]/10",
  },
  {
    icon: TelegramLogoIcon,
    href: "https://t.me/csmayoblox",
    label: "Telegram",
    hoverClass:
      "hover:text-[#229ed9] hover:border-[#229ed9]/30 hover:bg-[#229ed9]/10",
  },
  {
    icon: DiscordLogoIcon,
    href: "#",
    label: "Discord",
    hoverClass:
      "hover:text-[#5865f2] hover:border-[#5865f2]/30 hover:bg-[#5865f2]/10",
  },
];

// ── duplicate arrays for seamless marquee loop ────────────────────────────────
const paymentLoop = [
  ...PAYMENT_METHODS,
  ...PAYMENT_METHODS,
  ...PAYMENT_METHODS,
];

// ── Marquee ───────────────────────────────────────────────────────────────────

function Marquee({
  children,
  duration = 22,
}: {
  children: React.ReactNode;
  duration?: number;
}) {
  return (
    <div
      className="relative overflow-hidden"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, black 6%, black 94%, transparent)",
      }}
    >
      <motion.div
        animate={{ x: ["0%", "-33.33%"] }}
        transition={{ duration, repeat: Infinity, ease: "linear" }}
        className="flex gap-4"
        style={{ width: "max-content" }}
      >
        {children}
      </motion.div>
    </div>
  );
}

// ── Component ─────────────────────────────────────────────────────────────────

export default function PublicFooter() {
  return (
    <footer className="mt-16 border-t border-border/50 bg-background/80">
      {/* ── Main grid ── */}
      <div className="mx-auto max-w-6xl px-4 md:px-6 py-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
        {/* Brand */}
        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-center gap-2.5">
            <img
              src="/bocil-mayo-logo.png"
              alt="Bocil Mayo"
              className="h-9 w-9 rounded-xl object-contain"
            />
            <span className="font-heading text-lg font-bold text-foreground">
              Bocil Mayo
            </span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
            Platform top-up game terpercaya di Indonesia. Proses cepat, harga
            bersahabat, dan transaksi aman untuk semua game favoritmu.
          </p>

          {/* Socials */}
          <div className="flex items-center gap-1.5">
            {SOCIALS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noopener noreferrer"
                className="w-7 h-7 flex items-center justify-center rounded-lg bg-secondary text-muted-foreground hover:bg-primary/15 hover:text-primary transition-all duration-200"
              >
                <Icon size={14} weight="fill" />
              </a>
            ))}
          </div>
        </div>

        {/* Navigasi */}
        <div className="lg:col-span-2 space-y-4">
          <h6 className="text-xs font-heading font-bold uppercase tracking-wider text-foreground">
            Navigasi
          </h6>
          <ul className="space-y-3">
            {QUICK_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <Link
                  to={href}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary font-medium transition-colors"
                >
                  <Icon size={14} />
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Informasi */}
        <div className="lg:col-span-2 space-y-4">
          <h6 className="text-xs font-heading font-bold uppercase tracking-wider text-foreground">
            Informasi
          </h6>
          <ul className="space-y-3">
            {PAGE_LINKS.map(({ label, href, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary font-medium transition-colors"
                >
                  <Icon size={14} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Top Up Game */}
        <div className="lg:col-span-4 space-y-4">
          <h6 className="text-xs font-heading font-bold uppercase tracking-wider text-foreground">
            Top Up Game
          </h6>
          <div className="grid grid-cols-2 gap-x-4 gap-y-3">
            {GAMES.map((g) => (
              <Link
                key={g.id}
                to={`/games/${g.id}/products`}
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary font-medium transition-colors"
              >
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ background: g.accent }}
                />
                {g.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* ── Payment methods ── */}
      <div className="border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 md:px-6 py-6 space-y-3">
          <h6 className="text-xs font-heading font-bold uppercase tracking-wider text-foreground">
            Metode Pembayaran
          </h6>
          <Marquee duration={20}>
            {paymentLoop.map((m, i) => (
              <div
                key={i}
                className="flex shrink-0 items-center gap-2 rounded-lg border border-border/30 bg-card px-3 py-2 select-none"
              >
                <div className="flex h-6 w-8 items-center justify-center rounded bg-white dark:bg-white/90">
                  <img
                    src={m.logo}
                    alt={m.name}
                    className="h-4 w-auto object-contain"
                    loading="lazy"
                    draggable={false}
                  />
                </div>
                <span className="text-xs font-heading font-semibold text-muted-foreground whitespace-nowrap">
                  {m.name}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>

      {/* ── Copyright bar ── */}
      <div className="border-t border-border/30">
        <div className="mx-auto max-w-6xl px-4 md:px-6 py-5 flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-xs text-muted-foreground font-heading">
            &copy; {new Date().getFullYear()} Bocil Mayo. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
