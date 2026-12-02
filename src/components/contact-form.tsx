"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Check } from "lucide-react";
import { categories, store } from "@/lib/data";

const field =
  "peer w-full border-b border-ink/20 bg-transparent pb-3 pt-6 text-ink outline-none transition-colors focus:border-ink placeholder-transparent";
const label =
  "pointer-events-none absolute left-0 top-6 text-sm text-muted transition-all duration-300 peer-focus:top-0 peer-focus:text-[11px] peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-0 peer-[:not(:placeholder-shown)]:text-[11px]";

// Form, mesajı WhatsApp'a hazır metin olarak iletir; sunucu tarafı gerekmez.
export const ContactForm = () => {
  const [sent, setSent] = useState(false);
  const [interest, setInterest] = useState<string[]>([]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Merhaba, ben ${data.get("name")}.`,
      interest.length ? `İlgilendiğim kategoriler: ${interest.join(", ")}.` : "",
      data.get("date") ? `Ziyaret tarihi: ${data.get("date")}.` : "",
      String(data.get("message") ?? ""),
      `Telefon: ${data.get("phone")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(`${store.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    setSent(true);
  };

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div
          key="ok"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-start gap-4 rounded-sm bg-sand p-10"
        >
          <span className="grid size-12 place-items-center rounded-full bg-ink text-ivory">
            <Check className="size-5" />
          </span>
          <p className="font-display text-3xl">Teşekkür ederiz!</p>
          <p className="text-sm text-muted">
            Mesajınız WhatsApp üzerinden iletilmek üzere hazırlandı. En kısa sürede size dönüş yapacağız.
          </p>
          <button type="button" onClick={() => setSent(false)} className="link-underline text-sm font-medium text-accent">
            Yeni mesaj
          </button>
        </motion.div>
      ) : (
        <motion.form key="form" onSubmit={onSubmit} exit={{ opacity: 0 }} className="space-y-8">
          <div className="grid gap-8 sm:grid-cols-2">
            <div className="relative">
              <input id="name" name="name" required placeholder="Ad Soyad" className={field} />
              <label htmlFor="name" className={label}>Ad Soyad</label>
            </div>
            <div className="relative">
              <input id="phone" name="phone" type="tel" required placeholder="Telefon" className={field} />
              <label htmlFor="phone" className={label}>Telefon</label>
            </div>
          </div>
          <div className="relative">
            <input id="date" name="date" type="date" placeholder="Tarih" className={field} />
            <label htmlFor="date" className="absolute left-0 top-0 text-[11px] text-muted">Tercih ettiğiniz ziyaret tarihi</label>
          </div>
          <fieldset>
            <legend className="text-[11px] text-muted">İlgilendiğiniz kategoriler</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {categories.map((c) => {
                const active = interest.includes(c.name);
                return (
                  <button
                    key={c.slug}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setInterest((p) => (active ? p.filter((x) => x !== c.name) : [...p, c.name]))}
                    className={`rounded-full border px-4 py-2 text-sm transition-all duration-300 ${
                      active ? "border-ink bg-ink text-ivory" : "border-ink/15 text-ink-soft hover:border-ink/40"
                    }`}
                  >
                    {c.name}
                  </button>
                );
              })}
            </div>
          </fieldset>
          <div className="relative">
            <textarea id="message" name="message" rows={4} placeholder="Mesajınız" className={`${field} resize-none`} />
            <label htmlFor="message" className={label}>Mesajınız</label>
          </div>
          <button
            type="submit"
            className="group inline-flex items-center gap-2 rounded-full bg-ink px-8 py-4 text-sm font-medium text-ivory transition-colors hover:bg-accent"
          >
            Randevu Talebi Gönder
            <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </button>
        </motion.form>
      )}
    </AnimatePresence>
  );
};
