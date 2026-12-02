"use client";

import { useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product-card";
import { categories, colors, products, styles, type ColorName, type Style } from "@/lib/data";
import { cn } from "@/lib/cn";

const ease = [0.22, 1, 0.36, 1] as const;
const sorts = [
  { value: "onerilen", label: "Önerilen" },
  { value: "yeni", label: "En Yeniler" },
  { value: "az", label: "A → Z" },
  { value: "za", label: "Z → A" },
] as const;
type Sort = (typeof sorts)[number]["value"];

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);

export const CollectionExplorer = () => {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const category = searchParams.get("kategori") ?? "tumu";

  const [query, setQuery] = useState("");
  const [selectedStyles, setSelectedStyles] = useState<Style[]>([]);
  const [selectedColors, setSelectedColors] = useState<ColorName[]>([]);
  const [sort, setSort] = useState<Sort>("onerilen");
  const [panelOpen, setPanelOpen] = useState(false);

  const onlyNew = searchParams.get("yeni") === "1";

  // Kategori ve "yeni" filtresi URL'de tutulur; böylece menüden gelen bağlantılar doğrudan çalışır.
  const updateParam = (key: string, value: string | null) => {
    const params = new URLSearchParams(searchParams.toString());
    if (value === null) params.delete(key);
    else params.set(key, value);
    const qs = params.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };
  const setCategory = (slug: string) => updateParam("kategori", slug === "tumu" ? null : slug);
  const setOnlyNew = (value: boolean) => updateParam("yeni", value ? "1" : null);

  const filtered = useMemo(() => {
    const q = query.trim().toLocaleLowerCase("tr-TR");
    const list = products.filter(
      (p) =>
        (category === "tumu" || p.category === category) &&
        (selectedStyles.length === 0 || selectedStyles.includes(p.style)) &&
        (selectedColors.length === 0 || p.colors.some((c) => selectedColors.includes(c))) &&
        (!onlyNew || p.isNew) &&
        (!q || `${p.name} ${p.summary}`.toLocaleLowerCase("tr-TR").includes(q)),
    );
    if (sort === "yeni") return [...list].sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
    if (sort === "az") return [...list].sort((a, b) => a.name.localeCompare(b.name, "tr"));
    if (sort === "za") return [...list].sort((a, b) => b.name.localeCompare(a.name, "tr"));
    return list;
  }, [category, query, selectedStyles, selectedColors, onlyNew, sort]);

  const activeCount = selectedStyles.length + selectedColors.length + (onlyNew ? 1 : 0);
  const clearAll = () => {
    setSelectedStyles([]);
    setSelectedColors([]);
    setOnlyNew(false);
    setQuery("");
  };

  const filterPanel = (
    <div className="space-y-10">
      <div>
        <p className="eyebrow">Stil</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {styles.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSelectedStyles((prev) => toggle(prev, s))}
              aria-pressed={selectedStyles.includes(s)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-all duration-300",
                selectedStyles.includes(s)
                  ? "border-ink bg-ink text-ivory"
                  : "border-ink/15 text-ink-soft hover:border-ink/40",
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow">Renk</p>
        <div className="mt-4 grid grid-cols-2 gap-2">
          {colors.map((c) => {
            const active = selectedColors.includes(c.name);
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => setSelectedColors((prev) => toggle(prev, c.name))}
                aria-pressed={active}
                className={cn(
                  "flex items-center gap-3 rounded-sm px-2 py-2 text-left text-sm transition-colors",
                  active ? "bg-sand text-ink" : "text-ink-soft hover:bg-sand/60",
                )}
              >
                <span
                  className={cn(
                    "size-5 rounded-full border transition-all",
                    active ? "border-ink ring-2 ring-ink/20 ring-offset-2 ring-offset-sand" : "border-ink/10",
                  )}
                  style={{ background: c.hex }}
                />
                {c.name}
              </button>
            );
          })}
        </div>
      </div>
      <label className="flex cursor-pointer items-center justify-between text-sm text-ink-soft">
        Sadece yeni ürünler
        <span className="relative">
          <input type="checkbox" checked={onlyNew} onChange={(e) => setOnlyNew(e.target.checked)} className="peer sr-only" />
          <span className="block h-6 w-11 rounded-full bg-stone transition-colors peer-checked:bg-ink" />
          <span className="absolute left-1 top-1 size-4 rounded-full bg-ivory transition-transform duration-300 peer-checked:translate-x-5" />
        </span>
      </label>
      {activeCount > 0 && (
        <button type="button" onClick={clearAll} className="link-underline text-sm font-medium text-accent">
          Filtreleri temizle ({activeCount})
        </button>
      )}
    </div>
  );

  return (
    <div>
      {/* Kategori sekmeleri */}
      <div className="sticky top-20 z-30 -mx-5 border-b border-ink/10 bg-ivory/90 px-5 backdrop-blur-xl md:-mx-10 md:px-10">
        <div className="flex gap-1 overflow-x-auto py-3 [scrollbar-width:none]">
          {[{ slug: "tumu", name: "Tümü" }, ...categories].map((c) => {
            const active = category === c.slug;
            return (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCategory(c.slug)}
                className={cn(
                  "relative shrink-0 rounded-full px-5 py-2.5 text-sm transition-colors duration-300",
                  active ? "text-ivory" : "text-ink-soft hover:text-ink",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="cat-pill"
                    className="absolute inset-0 rounded-full bg-ink"
                    transition={{ duration: 0.5, ease }}
                  />
                )}
                <span className="relative">{c.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-10 grid gap-12 lg:grid-cols-[260px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-44">{filterPanel}</div>
        </aside>

        <div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative flex-1 sm:max-w-sm">
              <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ürün ara…"
                aria-label="Ürün ara"
                className="w-full rounded-full border border-ink/15 bg-transparent py-3 pl-11 pr-4 text-sm outline-none transition-colors placeholder:text-muted focus:border-ink"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPanelOpen(true)}
                className="flex items-center gap-2 rounded-full border border-ink/15 px-5 py-3 text-sm lg:hidden"
              >
                <SlidersHorizontal className="size-4" /> Filtrele
                {activeCount > 0 && (
                  <span className="grid size-5 place-items-center rounded-full bg-accent text-[10px] text-ivory">
                    {activeCount}
                  </span>
                )}
              </button>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                aria-label="Sırala"
                className="rounded-full border border-ink/15 bg-transparent px-5 py-3 text-sm outline-none focus:border-ink"
              >
                {sorts.map((s) => (
                  <option key={s.value} value={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <p className="mt-6 text-sm text-muted">
            <span className="font-medium text-ink">{filtered.length}</span> ürün listeleniyor
          </p>

          <motion.div layout className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((p, i) => (
                <motion.div
                  key={p.slug}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, delay: Math.min(i, 6) * 0.04, ease }}
                >
                  <ProductCard product={p} priority={i < 3} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {filtered.length === 0 && (
            <div className="mt-10 rounded-sm border border-dashed border-ink/20 p-16 text-center">
              <p className="font-display text-3xl">Aradığınız kriterlerde ürün bulunamadı.</p>
              <p className="mt-3 text-sm text-muted">
                Filtreleri değiştirmeyi deneyin ya da mağazamızla iletişime geçin; katalog dışı seçeneklerimiz de var.
              </p>
              <button
                type="button"
                onClick={() => {
                  clearAll();
                  router.replace(pathname, { scroll: false });
                }}
                className="mt-6 rounded-full bg-ink px-6 py-3 text-sm text-ivory"
              >
                Tüm ürünleri göster
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobil filtre paneli */}
      <AnimatePresence>
        {panelOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setPanelOpen(false)}
              className="fixed inset-0 z-[70] bg-ink/40 backdrop-blur-sm lg:hidden"
            />
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ duration: 0.5, ease }}
              className="fixed inset-x-0 bottom-0 z-[80] max-h-[85vh] overflow-y-auto rounded-t-3xl bg-ivory p-6 pb-10 lg:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <p className="font-display text-3xl">Filtrele</p>
                <button
                  type="button"
                  onClick={() => setPanelOpen(false)}
                  aria-label="Kapat"
                  className="grid size-10 place-items-center rounded-full border border-ink/15"
                >
                  <X className="size-4" />
                </button>
              </div>
              {filterPanel}
              <button
                type="button"
                onClick={() => setPanelOpen(false)}
                className="mt-10 w-full rounded-full bg-ink py-4 text-sm font-medium text-ivory"
              >
                {filtered.length} ürünü göster
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};
