import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Instagram } from "@/components/instagram-icon";
import { Logo } from "@/components/logo";
import { categories, store } from "@/lib/data";

const pages = [
  { href: "/koleksiyon", label: "Koleksiyon" },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

export const Footer = () => (
  <footer className="relative overflow-hidden bg-gradient-to-br from-ink via-ink to-ink-bright text-ivory">
    <div className="mx-auto max-w-[1400px] px-5 md:px-10">
      <div className="flex flex-col gap-10 border-b border-ivory/10 py-20 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow !text-accent-light">Showroom&apos;umuza bekliyoruz</p>
          <h2 className="mt-5 font-display text-5xl font-light leading-[1.05] md:text-7xl">
            Evinizin hikâyesini <em className="text-accent-light">birlikte</em> yazalım.
          </h2>
        </div>
        <Link
          href="/iletisim"
          className="group flex size-36 shrink-0 items-center justify-center rounded-full border border-ivory/20 text-center text-sm transition-all duration-500 hover:scale-105 hover:border-accent hover:bg-accent"
        >
          <span className="flex flex-col items-center gap-1">
            Randevu Al
            <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
          </span>
        </Link>
      </div>

      <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-ivory/60">
            Tokat&apos;ta Bellona kalitesini, kişiye özel danışmanlık ve özenli teslimat hizmetiyle sunuyoruz.
          </p>
          <div className="mt-8 flex gap-3">
            <a
              href={store.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className="grid size-11 place-items-center rounded-full border border-ivory/15 transition-colors hover:border-accent hover:bg-accent"
            >
              <Instagram className="size-4" />
            </a>
            <a
              href={store.whatsapp}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="grid size-11 place-items-center rounded-full border border-ivory/15 transition-colors hover:border-accent hover:bg-accent"
            >
              <MessageCircle className="size-4" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow !text-accent-light">Koleksiyonlar</p>
          <ul className="mt-6 space-y-3 text-sm text-ivory/70">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/koleksiyon?kategori=${c.slug}`} className="link-underline hover:text-ivory">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <p className="eyebrow !text-accent-light">Kurumsal</p>
          <ul className="mt-6 space-y-3 text-sm text-ivory/70">
            {pages.map((p) => (
              <li key={p.href}>
                <Link href={p.href} className="link-underline hover:text-ivory">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-3">
          <p className="eyebrow !text-accent-light">İletişim</p>
          <ul className="mt-6 space-y-4 text-sm text-ivory/70">
            <li className="flex gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0 text-accent-light" /> {store.address}
            </li>
            <li>
              <a href={store.phoneHref} className="flex gap-3 hover:text-ivory">
                <Phone className="mt-0.5 size-4 shrink-0 text-accent-light" /> {store.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${store.email}`} className="flex gap-3 hover:text-ivory">
                <Mail className="mt-0.5 size-4 shrink-0 text-accent-light" /> {store.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock className="mt-0.5 size-4 shrink-0 text-accent-light" />
              <span>
                {store.hours.map((h) => (
                  <span key={h.day} className="block">
                    {h.day}: {h.time}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-ivory/10 py-8 text-xs text-ivory/45 md:flex-row md:justify-between">
        <p>© 2026 Bellona Tokat. Tüm hakları saklıdır.</p>
        <p>Bellona yetkili satış mağazası</p>
      </div>
    </div>

    <p
      aria-hidden
      className="pointer-events-none select-none whitespace-nowrap text-center font-display text-[22vw] font-light leading-[0.75] tracking-[0.05em] text-ivory/[0.04]"
    >
      BELLONA
    </p>
  </footer>
);
