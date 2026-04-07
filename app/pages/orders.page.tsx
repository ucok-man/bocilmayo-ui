import { MagnifyingGlassIcon, PackageIcon } from "@phosphor-icons/react";
import { useForm } from "@tanstack/react-form";
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import * as z from "zod";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "~/components/ui/field";

const formSchema = z.object({
  orderId: z
    .string()
    .min(1, "Order ID tidak boleh kosong.")
    .regex(/^BM-\d+$/i, "Format tidak valid. Contoh: BM-8821"),
});

export default function OrdersPage() {
  const navigate = useNavigate();

  const form = useForm({
    defaultValues: {
      orderId: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      navigate(`/orders/${encodeURIComponent(value.orderId.trim())}`);
    },
  });

  return (
    <div className="min-h-[80vh] p-4 md:p-6 min-w-0 w-full overflow-x-hidden flex items-center justify-center">
      {/* Search form */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1, ease: [0.25, 0.8, 0.25, 1] }}
        className="max-w-xl mx-auto"
      >
        <div className="rounded-2xl border border-border/50 bg-card p-6 md:p-8 space-y-6">
          {/* Instruction */}
          <div className="space-y-1">
            <h2 className="font-heading font-bold text-base text-foreground">
              Cari Pesanan
            </h2>
            <p className="text-sm text-muted-foreground">
              Masukkan Order ID yang kamu terima lewat email atau WhatsApp
              setelah transaksi berhasil.
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              form.handleSubmit();
            }}
            className="space-y-4"
          >
            <FieldGroup>
              <form.Field
                name="orderId"
                children={(field) => {
                  const isInvalid =
                    field.state.meta.isTouched && !field.state.meta.isValid;
                  return (
                    <Field data-invalid={isInvalid}>
                      <FieldLabel
                        htmlFor={field.name}
                        className="text-xs font-heading font-semibold text-foreground/70"
                      >
                        Order ID
                      </FieldLabel>
                      <div className="relative">
                        <PackageIcon
                          className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
                          size={16}
                          weight="fill"
                        />
                        <input
                          id={field.name}
                          name={field.name}
                          type="text"
                          value={field.state.value}
                          onBlur={field.handleBlur}
                          onChange={(e) => field.handleChange(e.target.value)}
                          aria-invalid={isInvalid}
                          placeholder="Contoh: BM-8821"
                          autoComplete="off"
                          spellCheck={false}
                          className="w-full h-11 pl-10 pr-4 text-sm bg-secondary/50 border border-border/60 text-foreground placeholder:text-muted-foreground/40 rounded-xl focus:outline-none focus:border-primary/50 focus:bg-secondary/80 transition-all duration-200 font-mono tracking-wide aria-invalid:border-destructive/60 aria-invalid:bg-destructive/5"
                        />
                      </div>
                      <FieldDescription>
                        Order ID diawali dengan{" "}
                        <span className="font-mono text-primary/70">BM-</span>{" "}
                        diikuti nomor pesanan.
                      </FieldDescription>
                      {isInvalid && (
                        <FieldError errors={field.state.meta.errors} />
                      )}
                    </Field>
                  );
                }}
              />
            </FieldGroup>

            {/* Submit */}
            <form.Subscribe
              selector={(state) => [state.canSubmit, state.isSubmitting]}
              children={([canSubmit, isSubmitting]) => (
                <button
                  type="submit"
                  disabled={!canSubmit || !!isSubmitting}
                  className="w-full h-11 flex items-center justify-center gap-2 rounded-xl text-sm font-heading font-bold text-white bg-primary hover:bg-primary/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 hover:shadow-lg hover:shadow-primary/25 active:scale-[0.98]"
                >
                  <MagnifyingGlassIcon size={16} weight="bold" />
                  {isSubmitting ? "Mencari..." : "Cari Pesanan"}
                </button>
              )}
            />
          </form>

          {/* Divider + help */}
          <div className="pt-2 border-t border-border/40 flex items-start gap-3">
            <div className="w-5 h-5 rounded-full bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0 mt-0.5">
              <span className="text-[10px] font-bold text-amber-500">!</span>
            </div>
            <p className="text-[12px] text-muted-foreground leading-relaxed">
              Tidak menemukan Order ID? Cek folder{" "}
              <span className="text-foreground/70 font-semibold">Spam</span>{" "}
              atau{" "}
              <span className="text-foreground/70 font-semibold">
                Promotions
              </span>{" "}
              di emailmu, atau hubungi CS kami melalui WhatsApp.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
