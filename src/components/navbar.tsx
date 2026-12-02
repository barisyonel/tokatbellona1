"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { ArrowRight, ArrowUpRight, ChevronDown, LayoutGrid, Phone, Sparkles, X } from "lucide-react";
import { Instagram } from "@/components/instagram-icon";
import { Logo } from "@/components/logo";
import { categories, products, store } from "@/lib/data";
import { cn } from "@/lib/cn";

const links = [
  { href: "/", label: "Ana Sayfa" },
  { href: "/koleksiyon", label: "Koleksiyon", mega: true },
  { href: "/hakkimizda", label: "Hakkımızda" },
  { href: "/iletisim", label: "İletişim" },
];

const ease = [0.22, 1, 0.36, 1] as const;
const countOf = (slug: string) => products.filter((p) => p.category === slug).length;
const newCount = products.filter((p) => p.isNew).length;

export const Navbar = () => {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileCollectionOpen, setMobileCollectionOpen] = useState(true);
  const pointerType = useRef("");

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 400 && !megaOpen);
  });

  // Menüdeki herhangi bir bağlantıya tıklanınca açık menüleri kapat.
  const closeOnLink = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) {
      setMobileOpen(false);
      setMegaOpen(false);
    }
  };

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMegaOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [megaOpen]);

  const overHero = pathname === "/" && !scrolled && !megaOpen;
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <motion.header
        animate={{ y: hidden ? "-100%" : "0%" }}
        transition={{ duration: 0.5, ease }}
        onMouseLeave={() => setMegaOpen(false)}
        onClick={closeOnLink}
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-colors duration-500",
          overHero ? "bg-transparent" : "border-b border-ink/10 bg-ivory/90 backdrop-blur-xl",
        )}
      >
        <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-5 md:px-10">
          <Logo light={overHero} />

          <nav className="hidden items-center gap-8 lg:flex" aria-label="Ana menü">
            {links.map((l) =>
              l.mega ? (
                <button
                  key={l.href}
                  type="button"
                  onPointerEnter={(e) => e.pointerType === "mouse" && setMegaOpen(true)}
                  onPointerDown={(e) => (pointerType.current = e.pointerType)}
                  onClick={() => {
                    // Fareyle üzerine gelince zaten açılıyor; tıklama açık tutar. Dokunmatik/klavyede aç-kapa yapar.
                    if (pointerType.current === "mouse") setMegaOpen(true);
                    else setMegaOpen((v) => !v);
                    pointerType.current = "";
                  }}
                  aria-expanded={megaOpen}
                  aria-controls="mega-menu"
                  className={cn(
                    "group flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-300",
                    megaOpen
                      ? "border-ink bg-ink text-ivory"
                      : overHero
                        ? "border-ivory/40 text-ivory hover:bg-ivory/10"
                        : "border-ink/20 text-ink hover:border-ink",
                  )}
                >
                  <LayoutGrid className="size-3.5" />
                  {l.label}
                  <span
                    className={cn(
                      "rounded-full px-1.5 py-0.5 text-[10px] leading-none",
                      megaOpen ? "bg-accent-light text-ink" : "bg-accent text-ivory",
                    )}
                  >
                    {categories.length}
                  </span>
                  <ChevronDown className={cn("size-3.5 transition-transform duration-300", megaOpen && "rotate-180")} />
                </button>
              ) : (
                <div key={l.href} onMouseEnter={() => setMegaOpen(false)} className="relative">
                  <Link
                    href={l.href}
                    className={cn(
                      "block py-7 text-[13px] font-medium tracking-wide transition-colors duration-300",
                      overHero ? "text-ivory/85 hover:text-ivory" : "text-ink-soft hover:text-ink",
                    )}
                  >
                    {l.label}
                  </Link>
                  {isActive(l.href) && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute inset-x-0 bottom-5 h-px bg-accent"
                      transition={{ duration: 0.5, ease }}
                    />
                  )}
                </div>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={store.instagram}
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
              className={cn(
                "hidden size-10 place-items-center rounded-full border transition-colors duration-300 sm:grid",
                overHero
                  ? "border-ivory/30 text-ivory hover:bg-ivory hover:text-ink"
                  : "border-ink/15 text-ink hover:bg-ink hover:text-ivory",
              )}
            >
              <Instagram className="size-4" />
            </a>
            <Link
              href="/iletisim"
              className={cn(
                "group hidden items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-medium transition-all duration-300 md:flex",
                overHero ? "bg-ivory text-ink hover:bg-accent-light" : "bg-ink text-ivory hover:bg-accent",
              )}
            >
              Showroom Randevusu
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Menüyü aç"
              className={cn(
                "grid size-10 place-items-center rounded-full lg:hidden",
                overHero ? "text-ivory" : "text-ink",
              )}
            >
              <span className="flex w-5 flex-col gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3/4 self-end bg-current" />
              </span>
            </button>
          </div>
        </div>

        <AnimatePresence>
          {megaOpen && (
            <motion.div
              id="mega-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.45, ease }}
              className="hidden overflow-hidden border-t border-ink/10 bg-ivory shadow-[0_30px_60px_-30px_rgba(0,0,0,0.25)] lg:block"
            >
              <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-8 px-10 py-10">
                <div className="col-span-3 flex flex-col">
                  <p className="eyebrow">Koleksiyonlar</p>
                  <p className="mt-4 font-display text-3xl leading-tight text-ink">
                    Hangi odayı yeniliyorsunuz?
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    Bir kategori seçin, size uygun modelleri birlikte inceleyelim.
                  </p>
                  <div className="mt-auto space-y-3 pt-8">
                    <Link
                      href="/koleksiyon"
                      className="group flex items-center justify-between rounded-full bg-ink px-5 py-3.5 text-sm font-medium text-ivory transition-colors hover:bg-accent"
                    >
                      Tüm ürünler ({products.length})
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <Link
                      href="/koleksiyon?yeni=1"
                      className="group flex items-center justify-between rounded-full border border-ink/15 px-5 py-3.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                    >
                      <span className="flex items-center gap-2">
                        <Sparkles className="size-4 text-accent" /> Yeni gelenler ({newCount})
                      </span>
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>

                <ul className="col-span-9 grid grid-cols-3 gap-4">
                  {categories.map((c, i) => (
                    <motion.li
                      key={c.slug}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 * i, duration: 0.45, ease }}
                    >
                      <Link
                        href={`/koleksiyon?kategori=${c.slug}`}
                        className="group flex items-center gap-4 rounded-sm border border-ink/10 bg-white/40 p-2.5 pr-4 transition-all duration-300 hover:border-ink/30 hover:bg-white hover:shadow-sm"
                      >
                        <span className="relative size-20 shrink-0 overflow-hidden rounded-sm">
                          <Image
                            src={c.image}
                            alt=""
                            fill
                            sizes="80px"
                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-2xl leading-tight text-ink">{c.name}</span>
                          <span className="mt-1 block text-xs text-muted">{countOf(c.slug)} model</span>
                        </span>
                        <ArrowRight className="size-4 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1" />
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease }}
            onClick={closeOnLink}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-ink px-6 pb-10 pt-6 text-ivory lg:hidden"
          >
            <div className="flex items-center justify-between">
              <Logo light />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Menüyü kapat"
                className="grid size-11 place-items-center rounded-full border border-ivory/20"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav className="mt-10 flex flex-col" aria-label="Mobil menü">
              {links.map((l, i) => (
                <motion.div
                  key={l.href}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.07, duration: 0.6, ease }}
                  className="border-b border-ivory/10"
                >
                  {l.mega ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setMobileCollectionOpen((v) => !v)}
                        aria-expanded={mobileCollectionOpen}
                        className="flex w-full items-center gap-4 py-4 text-left font-display text-4xl"
                      >
                        <span className="text-xs text-accent-light">0{i + 1}</span>
                        {l.label}
                        <span className="ml-auto grid size-9 place-items-center rounded-full border border-ivory/20">
                          <ChevronDown
                            className={cn("size-4 transition-transform duration-300", mobileCollectionOpen && "rotate-180")}
                          />
                        </span>
                      </button>
                      <AnimatePresence initial={false}>
                        {mobileCollectionOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease }}
                            className="overflow-hidden"
                          >
                            <div className="grid grid-cols-2 gap-2 pb-5">
                              {categories.map((c) => (
                                <Link
                                  key={c.slug}
                                  href={`/koleksiyon?kategori=${c.slug}`}
                                  className="group relative h-24 overflow-hidden rounded-sm"
                                >
                                  <Image src={c.image} alt="" fill sizes="50vw" className="object-cover" />
                                  <span className="absolute inset-0 bg-gradient-to-t from-black/75 to-black/10" />
                                  <span className="absolute inset-x-3 bottom-2.5">
                                    <span className="block text-sm font-medium leading-tight">{c.name}</span>
                                    <span className="text-[11px] text-ivory/70">{countOf(c.slug)} model</span>
                                  </span>
                                </Link>
                              ))}
                              <Link
                                href="/koleksiyon"
                                className="col-span-2 flex items-center justify-between rounded-full bg-ivory px-5 py-3 text-sm font-medium text-ink"
                              >
                                Tüm ürünleri gör ({products.length})
                                <ArrowRight className="size-4" />
                              </Link>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={l.href} className="flex items-baseline gap-4 py-4 font-display text-4xl">
                      <span className="text-xs text-accent-light">0{i + 1}</span>
                      {l.label}
                    </Link>
                  )}
                </motion.div>
              ))}
            </nav>
            <div className="mt-auto flex flex-col gap-3 pt-10 text-sm text-ivory/70">
              <a href={store.phoneHref} className="flex items-center gap-3">
                <Phone className="size-4 text-accent-light" /> {store.phone}
              </a>
              <a href={store.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3">
                <Instagram className="size-4 text-accent-light" /> {store.instagramHandle}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
