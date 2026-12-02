import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Instagram } from "@/components/instagram-icon";
import { PageHeader } from "@/components/page-header";
import { ContactForm } from "@/components/contact-form";
import { Reveal } from "@/components/reveal";
import { store } from "@/lib/data";

export const metadata: Metadata = {
  title: "İletişim",
  description: "Bellona Tokat showroom adresi, telefon, çalışma saatleri ve randevu formu.",
};

const channels = [
  { icon: Phone, label: "Telefon", value: store.phone, href: store.phoneHref },
  { icon: MessageCircle, label: "WhatsApp", value: "Mesaj gönderin", href: store.whatsapp },
  { icon: Mail, label: "E-posta", value: store.email, href: `mailto:${store.email}` },
  { icon: Instagram, label: "Instagram", value: store.instagramHandle, href: store.instagram },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="İletişim"
        title="Showroom'umuzda sizi bekliyoruz"
        text="Randevu oluşturun, size özel bir danışman ayıralım. Dilerseniz telefon ya da WhatsApp üzerinden de bize ulaşabilirsiniz."
      />

      <section className="mx-auto grid max-w-[1400px] gap-16 px-5 pb-24 md:px-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-10">
          <div className="grid gap-px overflow-hidden rounded-sm bg-ink/10 sm:grid-cols-2">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.06} className="bg-ivory">
                <a
                  href={c.href}
                  target={c.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="group flex h-full flex-col gap-6 p-6 transition-colors duration-500 hover:bg-sand"
                >
                  <c.icon className="size-5 text-accent" strokeWidth={1.5} />
                  <span>
                    <span className="block text-xs uppercase tracking-[0.2em] text-muted">{c.label}</span>
                    <span className="mt-1 block font-display text-2xl text-ink">{c.value}</span>
                  </span>
                </a>
              </Reveal>
            ))}
          </div>

          <Reveal className="space-y-6 border-t border-ink/10 pt-8">
            <div className="flex gap-4">
              <MapPin className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.5} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Adres</p>
                <p className="mt-1 text-lg">{store.address}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <Clock className="mt-1 size-5 shrink-0 text-accent" strokeWidth={1.5} />
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">Çalışma Saatleri</p>
                {store.hours.map((h) => (
                  <p key={h.day} className="mt-1 text-lg">
                    {h.day} <span className="text-muted">· {h.time}</span>
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="rounded-sm border border-ink/10 p-8 md:p-12">
          <p className="eyebrow">Randevu Formu</p>
          <h2 className="mt-3 font-display text-4xl font-light">Size özel zaman ayıralım</h2>
          <div className="mt-10">
            <ContactForm />
          </div>
        </Reveal>
      </section>

      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-[1400px] overflow-hidden rounded-sm grayscale-[0.6] transition-all duration-700 hover:grayscale-0">
          <iframe
            src={store.mapEmbed}
            title="Bellona Tokat konum"
            loading="lazy"
            className="h-[460px] w-full border-0"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </section>
    </>
  );
}
