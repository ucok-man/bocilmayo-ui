import {
  ArrowLeftIcon,
  ArrowRightIcon,
  GameControllerIcon,
  IdentificationCardIcon,
  StarIcon,
  WhatsappLogoIcon,
} from "@phosphor-icons/react";
import { useForm } from "@tanstack/react-form";
import { motion } from "framer-motion";
import { useMemo } from "react";
import { Link, useNavigate, useParams } from "react-router";
import * as z from "zod";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";
import { GAMES } from "~/data/games";
import {
  useCheckoutStore,
  type CheckoutPlayerData,
} from "~/stores/checkout.store";

// ── Field config per game ─────────────────────────────────────────────────────

type ServerFieldConfig =
  | { type: "none" }
  | { type: "numeric"; label: string; placeholder: string; hint: string }
  | {
      type: "select";
      label: string;
      options: string[];
      hint: string;
    };

interface GameFieldConfig {
  accountIdLabel: string;
  accountIdPlaceholder: string;
  accountIdHint: string;
  serverField: ServerFieldConfig;
}

const GAME_FIELD_CONFIG: Record<string, GameFieldConfig> = {
  growtopia: {
    accountIdLabel: "Grow ID",
    accountIdPlaceholder: "Contoh: BocilMayo",
    accountIdHint: "Tuliskan hanya GROW ID saja (bukan email atau password).",
    serverField: { type: "none" },
  },
  "genshin-impact": {
    accountIdLabel: "ID Player",
    accountIdPlaceholder: "Contoh: 812345678",
    accountIdHint: "ID bisa dilihat di profil dalam game.",
    serverField: {
      type: "select",
      label: "Server",
      options: ["ASIA", "AMERICA", "EUROPE", "TW,HK,MO"],
      hint: "Pilih server sesuai akun Genshin Impact kamu.",
    },
  },
  "honor-of-kings": {
    accountIdLabel: "ID Player",
    accountIdPlaceholder: "Masukan ID Player anda",
    accountIdHint: "ID bisa dilihat di profil dalam game.",
    serverField: { type: "none" },
  },
  "mobile-legends": {
    accountIdLabel: "User ID",
    accountIdPlaceholder: "Contoh: 123456789",
    accountIdHint: "User ID MLBB bisa dilihat di pojok kiri atas profil game.",
    serverField: {
      type: "numeric",
      label: "Server ID",
      placeholder: "Contoh: 12345",
      hint: "Server ID tertera di bawah User ID kamu di profil game.",
    },
  },
  "free-fire": {
    accountIdLabel: "ID Player",
    accountIdPlaceholder: "Masukan ID Player akun kamu",
    accountIdHint: "ID bisa dilihat di profil dalam game.",
    serverField: { type: "none" },
  },
};

const DEFAULT_CONFIG: GameFieldConfig = {
  accountIdLabel: "ID Player",
  accountIdPlaceholder: "Masukan ID Player akun kamu",
  accountIdHint: "ID bisa dilihat di profil dalam game.",
  serverField: { type: "none" },
};

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function GamePlayerDataPage() {
  const { gameId } = useParams<{ gameId: string }>();
  const navigate = useNavigate();
  const game = GAMES.find((g) => g.id === gameId);
  const {
    product,
    playerData: storedPlayerData,
    setPlayerData,
  } = useCheckoutStore();

  const config: GameFieldConfig =
    (gameId ? GAME_FIELD_CONFIG[gameId] : undefined) ?? DEFAULT_CONFIG;
  const hasServer = config.serverField.type !== "none";

  // Dynamic Zod schema based on game
  const schema = useMemo(() => {
    const serverCfg = config.serverField;
    const serverSchema =
      serverCfg.type === "none"
        ? z.string()
        : serverCfg.type === "numeric"
          ? z
              .string()
              .min(1, "Server ID wajib diisi.")
              .regex(/^\d+$/, "Hanya boleh angka.")
          : z.string().min(1, "Server wajib dipilih.");

    return z.object({
      accountId: z.string().min(1, `${config.accountIdLabel} wajib diisi.`),
      serverId: serverSchema,
      whatsapp: z
        .string()
        .min(1, "Nomor WhatsApp wajib diisi.")
        .regex(
          /^[0-9+][0-9\s-]{8,14}$/,
          "Format nomor tidak valid. Contoh: 08123456789",
        ),
    });
  }, [config]);

  const form = useForm({
    defaultValues: {
      accountId: storedPlayerData?.accountId ?? "",
      serverId: storedPlayerData?.serverId ?? "",
      whatsapp: storedPlayerData?.whatsapp ?? "",
    },
    validators: { onSubmit: schema },
    onSubmit: async ({ value }) => {
      const data: CheckoutPlayerData = {
        accountId: value.accountId.trim(),
        whatsapp: value.whatsapp.trim(),
      };
      if (hasServer && value.serverId) {
        data.serverId = value.serverId.trim();
      }
      setPlayerData(data);
      navigate(`/games/${gameId}/payments`);
    },
  });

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
          <GameControllerIcon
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

  return (
    <div className="min-w-0 w-full overflow-x-hidden pb-10">
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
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
              to={`/games/${gameId}/products`}
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeftIcon size={13} weight="bold" />
              Kembali pilih produk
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
                Data Akun
              </h1>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="px-4 md:px-6 mt-2 space-y-4 max-w-2xl">
        {/* ── Form ─────────────────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.15 }}
          className="rounded-2xl border border-border/50 bg-card overflow-hidden"
        >
          <div
            className="px-4 py-3 border-b border-border/40 flex items-center gap-2"
            style={{ background: `${game.accent}08` }}
          >
            <IdentificationCardIcon
              size={14}
              weight="fill"
              style={{ color: game.accent }}
            />
            <p className="text-xs font-heading font-semibold text-foreground/80 uppercase tracking-wider">
              Masukan ID Player
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="p-4 space-y-5"
          >
            <FieldGroup>
              {/* ── Account ID ── */}
              <form.Field
                name="accountId"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        {config.accountIdLabel}
                      </FieldLabel>
                      <input
                        id={field.name}
                        name={field.name}
                        type="text"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder={config.accountIdPlaceholder}
                        autoComplete="off"
                        spellCheck={false}
                        className="w-full h-11 px-4 text-sm bg-secondary/50 border border-border/60 text-foreground placeholder:text-muted-foreground/40 rounded-xl focus:outline-none focus:border-primary/50 focus:bg-secondary/80 transition-all duration-200 font-mono tracking-wide aria-invalid:border-destructive/60 aria-invalid:bg-destructive/5"
                      />
                      <FieldDescription>
                        {config.accountIdHint}
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />

              {/* ── Server ID (Mobile Legends — numeric) ── */}
              {config.serverField.type === "numeric" && (
                <form.Field
                  name="serverId"
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid;
                    return (
                      <Field data-invalid={isInvalid}>
                        <FieldLabel htmlFor={field.name}>
                          {config.serverField.type === "numeric"
                            ? config.serverField.label
                            : "Server ID"}
                        </FieldLabel>
                        <input
                          id={field.name}
                          name={field.name}
                          type="text"
                          inputMode="numeric"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) =>
                            field.handleChange(
                              e.target.value.replace(/\D/g, ""),
                            )
                          }
                          aria-invalid={isInvalid}
                          placeholder={
                            config.serverField.type === "numeric"
                              ? config.serverField.placeholder
                              : ""
                          }
                          autoComplete="off"
                          className="w-full h-11 px-4 text-sm bg-secondary/50 border border-border/60 text-foreground placeholder:text-muted-foreground/40 rounded-xl focus:outline-none focus:border-primary/50 focus:bg-secondary/80 transition-all duration-200 font-mono tracking-wide aria-invalid:border-destructive/60 aria-invalid:bg-destructive/5"
                        />
                        <FieldDescription>
                          {config.serverField.type === "numeric"
                            ? config.serverField.hint
                            : ""}
                        </FieldDescription>
                        {isInvalid && (
                          <FieldError errors={field.state.meta.errors} />
                        )}
                      </Field>
                    );
                  }}
                />
              )}

              {/* ── Server (Genshin Impact — chip select) ── */}
              {config.serverField.type === "select" && (
                <form.Field
                  name="serverId"
                  children={(field) => {
                    const isInvalid =
                      field.state.meta.isTouched && !field.state.meta.isValid;
                    const opts =
                      config.serverField.type === "select"
                        ? config.serverField.options
                        : [];
                    const hint =
                      config.serverField.type === "select"
                        ? config.serverField.hint
                        : "";
                    const label =
                      config.serverField.type === "select"
                        ? config.serverField.label
                        : "Server";
                    return (
                      <Field data-invalid={isInvalid}>
                        <FieldLabel htmlFor={field.name}>{label}</FieldLabel>
                        <div
                          className="flex flex-wrap gap-2"
                          role="group"
                          aria-label={label}
                        >
                          {opts.map((opt: string) => {
                            const active = field.state.value === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => field.handleChange(opt)}
                                className={`
                                  px-4 py-2 rounded-xl text-sm font-heading font-semibold border transition-all duration-200
                                  focus:outline-none active:scale-[0.97]
                                  ${active ? "text-white border-transparent" : "bg-secondary/50 text-muted-foreground border-border/50 hover:bg-secondary hover:text-foreground"}
                                `}
                                style={
                                  active
                                    ? {
                                        background: game.accent,
                                        boxShadow: `0 3px 12px ${game.accent}40`,
                                      }
                                    : {}
                                }
                              >
                                {opt}
                              </button>
                            );
                          })}
                        </div>
                        <FieldDescription>{hint}</FieldDescription>
                        {isInvalid && (
                          <FieldError errors={field.state.meta.errors} />
                        )}
                      </Field>
                    );
                  }}
                />
              )}

              {/* ── WhatsApp ── */}
              <form.Field
                name="whatsapp"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel htmlFor={field.name}>
                        <span className="flex items-center gap-1.5">
                          <WhatsappLogoIcon
                            size={14}
                            weight="fill"
                            className="text-emerald-500"
                          />
                          Nomor WhatsApp
                        </span>
                      </FieldLabel>
                      <input
                        id={field.name}
                        name={field.name}
                        type="tel"
                        value={field.state.value}
                        onBlur={field.handleBlur}
                        onChange={(e) => field.handleChange(e.target.value)}
                        aria-invalid={isInvalid}
                        placeholder="Contoh: 08123456789"
                        autoComplete="tel"
                        className="w-full h-11 px-4 text-sm bg-secondary/50 border border-border/60 text-foreground placeholder:text-muted-foreground/40 rounded-xl focus:outline-none focus:border-primary/50 focus:bg-secondary/80 transition-all duration-200 font-mono tracking-wide aria-invalid:border-destructive/60 aria-invalid:bg-destructive/5"
                      />
                      <FieldDescription>
                        Bukti pembayaran akan dikirim ke nomor WhatsApp ini.
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />
            </FieldGroup>

            {/* ── Submit ── */}
            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <button
                  type="submit"
                  disabled={!canSubmit || !!isSubmitting}
                  className="w-full h-11 flex items-center justify-center gap-2 rounded-xl text-sm font-heading font-bold text-white transition-all duration-200 hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed active:scale-[0.98]"
                  style={{
                    background: game.accent,
                    boxShadow: `0 4px 20px ${game.accent}40`,
                  }}
                >
                  {isSubmitting ? (
                    "Memproses..."
                  ) : (
                    <>
                      Lanjut ke Pembayaran
                      <ArrowRightIcon size={15} weight="bold" />
                    </>
                  )}
                </button>
              )}
            />

            {/* Disclaimer */}
            <p className="text-[11px] text-muted-foreground/60 text-center leading-relaxed">
              Pastikan semua data benar sebelum melanjutkan.{" "}
              <span className="text-foreground/40">
                Top Up tidak dapat dibatalkan jika data salah.
              </span>
            </p>
          </form>
        </motion.div>

        {/* Star rating hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex items-center justify-center gap-1.5 pb-4"
        >
          {[1, 2, 3, 4, 5].map((s) => (
            <StarIcon
              key={s}
              size={12}
              weight="fill"
              style={{ color: game.accent }}
            />
          ))}
          <p className="text-[11px] text-muted-foreground ml-1">
            Rated {game.rating} · {game.sales} transaksi berhasil
          </p>
        </motion.div>
      </div>
    </div>
  );
}
