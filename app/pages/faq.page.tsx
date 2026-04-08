import {
  ChatCircleDotsIcon,
  LockKeyIcon,
  QuestionIcon,
  ShoppingCartIcon,
  UserIcon,
} from "@phosphor-icons/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";

const faqCategories = [
  {
    id: "akun",
    label: "Akun",
    icon: UserIcon,
    color: "#60a5fa",
    gradient: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/30",
    iconBg: "bg-blue-500/10",
    items: [
      {
        q: "Apakah data akun saya di Panya Store terjamin keamanannya?",
        a: "Sangat Aman. Kami selalu berupaya untuk menjaga data seluruh pelanggan Panya Store dan tidak akan pernah memperjualbelikan data tersebut kepada siapapun.",
      },
      {
        q: "Bagaimana jika saya lupa password akun saya?",
        a: null,
        aCustom: (
          <span>
            Jika kamu lupa dengan password akun kamu, kamu dapat langsung
            melakukan reset password di{" "}
            <a
              href="https://panyastore.com/forgot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              panyastore.com/forgot
            </a>
            . Kamu hanya perlu mengisi username kamu dan kami akan secara
            otomatis mengirimkan Kode OTP ke No. WhatsApp akun kamu.
          </span>
        ),
      },
      {
        q: "Apakah saya bisa menghapus akun saya?",
        a: null,
        aCustom: (
          <span>
            Untuk melakukan hapus akun, kamu perlu melakukan konfirmasi kepada
            admin PanyaStore melalui pusat bantuan PanyaStore di{" "}
            <a
              href="https://panyastore.com/bantuan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              panyastore.com/bantuan
            </a>
            .
          </span>
        ),
      },
    ],
  },
  {
    id: "pembelian",
    label: "Pembelian",
    icon: ShoppingCartIcon,
    color: "#ff7797",
    gradient: "from-primary/20 to-primary/5",
    borderColor: "border-primary/30",
    iconBg: "bg-primary/10",
    items: [
      {
        q: "Apakah membeli item di Panya Store aman?",
        a: "Sangat Aman, karena kami menyediakan produk dari Supplier yang berkualitas dan ternama. Kami tidak pernah menyediakan produk illegal demi menjaga keamanan akun Game dan kepercayaan dari pelanggan PanyaStore.",
      },
      {
        q: "Berapa lama proses pembelian item atau topup saldo di Panya Store?",
        a: "Proses pembelian item atau topup saldo di PanyaStore memakan waktu sekitar 1–60 detik saja setelah kamu melakukan pembayaran karena semua sistem di Panya Store sudah berjalan secara otomatis.",
      },
      {
        q: "Apa yang harus saya lakukan jika pembelian saya bermasalah?",
        a: null,
        aCustom: (
          <span>
            Kamu dapat mengirim pesan dengan menyertakan ID Pesanan kamu kepada
            admin Panya Store di halaman bantuan berikut:{" "}
            <a
              href="https://panyastore.com/bantuan"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline underline-offset-2 hover:opacity-80 transition-opacity"
            >
              panyastore.com/bantuan
            </a>
            .
          </span>
        ),
      },
    ],
  },
];

function FaqAccordionItem({
  q,
  a,
  aCustom,
  index,
  color,
}: {
  q: string;
  a: string | null;
  aCustom?: React.ReactNode;
  index: number;
  color: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.06,
        duration: 0.35,
        ease: [0.25, 0.8, 0.25, 1],
      }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full text-left group"
      >
        <div
          className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
            open
              ? "border-border/60 bg-card/60 shadow-sm"
              : "border-border/30 bg-card/30 hover:border-border/50 hover:bg-card/50"
          }`}
        >
          {/* Question row */}
          <div className="flex items-start gap-3 px-4 py-3.5">
            <div
              className="mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center transition-all duration-300"
              style={{
                background: open ? `${color}22` : "transparent",
                border: `1.5px solid ${open ? color : "transparent"}`,
              }}
            >
              <QuestionIcon
                size={11}
                weight="bold"
                style={{ color: open ? color : "var(--muted-foreground)" }}
                className="transition-colors duration-300"
              />
            </div>
            <span className="flex-1 text-sm font-heading font-semibold text-foreground/90 leading-snug">
              {q}
            </span>
            <motion.div
              animate={{ rotate: open ? 180 : 0 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="mt-0.5 shrink-0"
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 14 14"
                fill="none"
                className="text-muted-foreground"
              >
                <path
                  d="M3 5l4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </div>

          {/* Answer */}
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                key="answer"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.28, ease: [0.25, 0.8, 0.25, 1] }}
                className="overflow-hidden"
              >
                <div className="px-4 pb-4 pt-0">
                  <div
                    className="h-px w-full mb-3 opacity-40"
                    style={{
                      background: `linear-gradient(90deg, ${color}60, transparent)`,
                    }}
                  />
                  <p className="text-[13px] text-muted-foreground leading-relaxed pl-8">
                    {aCustom ?? a}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </button>
    </motion.div>
  );
}

export default function FaqPage() {
  return (
    <div className="p-4 md:p-6 min-w-0 w-full overflow-x-hidden">
      {/* Hero header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.25, 0.8, 0.25, 1] }}
        className="relative rounded-3xl overflow-hidden border border-border/40 bg-linear-to-br from-primary/6 via-purple-500/4 to-violet-500/3 dark:from-[#0f0a14] dark:via-[#140a1a] dark:to-[#180a20] px-6 py-8 md:px-10 md:py-10 mb-6"
      >
        {/* Ambient blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div
            className="absolute -top-10 right-0 w-72 h-72 rounded-full opacity-15 blur-3xl"
            style={{
              background: "radial-gradient(circle, #ff779740, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-10 left-0 w-56 h-56 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #7c3aed40, transparent 70%)",
            }}
          />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
          {/* Icon badge */}
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
            style={{
              background:
                "linear-gradient(135deg, #ff779730 0%, #7c3aed30 100%)",
              border: "1px solid #ff779730",
            }}
          >
            <ChatCircleDotsIcon
              size={28}
              weight="fill"
              className="text-primary"
            />
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-heading font-bold tracking-widest text-primary/70 uppercase">
                Pusat Bantuan
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-heading font-bold text-foreground tracking-tight leading-tight">
              Pertanyaan yang Sering{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, #ff7797 0%, #c850c0 50%, #7c3aed 100%)",
                }}
              >
                Ditanyakan
              </span>
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground max-w-lg">
              Temukan jawaban atas pertanyaan umum seputar akun dan transaksi di
              Panya Store.
            </p>
          </div>
        </div>

        {/* Decorative lock icon */}
        <div className="absolute right-6 bottom-4 opacity-[0.04] pointer-events-none select-none">
          <LockKeyIcon size={120} weight="fill" />
        </div>
      </motion.div>

      {/* FAQ Categories */}
      <div className="space-y-6">
        {faqCategories.map((cat, catIdx) => (
          <motion.section
            key={cat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.1 + catIdx * 0.1,
              duration: 0.4,
              ease: [0.25, 0.8, 0.25, 1],
            }}
          >
            {/* Category header */}
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center ${cat.iconBg}`}
                style={{ border: `1px solid ${cat.color}30` }}
              >
                <cat.icon
                  size={16}
                  weight="fill"
                  style={{ color: cat.color }}
                />
              </div>
              <h2 className="font-heading font-bold text-base text-foreground tracking-tight">
                {cat.label}
              </h2>
              <div
                className="flex-1 h-px opacity-20"
                style={{
                  background: `linear-gradient(90deg, ${cat.color}, transparent)`,
                }}
              />
              <span
                className="text-[10px] font-heading font-bold px-2 py-0.5 rounded-full"
                style={{
                  color: cat.color,
                  background: `${cat.color}18`,
                  border: `1px solid ${cat.color}30`,
                }}
              >
                {cat.items.length} pertanyaan
              </span>
            </div>

            {/* Accordion items */}
            <div className="space-y-2">
              {cat.items.map((item, i) => (
                <FaqAccordionItem
                  key={i}
                  index={i}
                  q={item.q}
                  a={item.a}
                  aCustom={item.aCustom}
                  color={cat.color}
                />
              ))}
            </div>
          </motion.section>
        ))}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.4, ease: [0.25, 0.8, 0.25, 1] }}
        className="mt-8 rounded-2xl border border-border/30 bg-card/30 px-5 py-5 flex flex-col sm:flex-row items-start sm:items-center gap-4"
      >
        <div className="flex-1">
          <p className="text-sm font-heading font-semibold text-foreground">
            Masih punya pertanyaan lain?
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            Admin kami siap membantu kamu kapan saja.
          </p>
        </div>
        <a
          href="https://panyastore.com/bantuan"
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-heading font-bold text-white transition-all duration-200 hover:opacity-90 hover:scale-[1.02] active:scale-[0.98]"
          style={{
            background:
              "linear-gradient(135deg, #ff7797 0%, #c850c0 50%, #7c3aed 100%)",
            boxShadow: "0 4px 14px #ff779730",
          }}
        >
          <ChatCircleDotsIcon size={14} weight="fill" />
          Hubungi Admin
        </a>
      </motion.div>
    </div>
  );
}
