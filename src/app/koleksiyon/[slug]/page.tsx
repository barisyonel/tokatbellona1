import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ArrowLeft, ArrowUpRight, Check, MessageCircle, Phone } from "lucide-react";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { colors, getCategory, getProduct, products, store } from "@/lib/data";

export const generateStaticParams = () => products.map((p) => ({ slug: p.slug }));

export const generateMetadata = async ({ params }: PageProps<"/koleksiyon/[slug]">): Promise<Metadata> => {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return { title: `${product.name} ${getCategory(product.category)?.name ?? ""}`, description: product.summary };
};

const ProductDetail = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).concat(
    products.filter((p) => p.category !== product.category && p.style === product.style),
  ).slice(0, 3);
  const whatsappText = encodeURIComponent(`Merhaba, ${product.name} ${category?.name ?? ""} hakkında bilgi almak istiyorum.`);

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-5 pt-28 md:px-10 md:pt-32">
        <nav aria-label="Sayfa yolu" className="flex items-center gap-2 text-xs text-muted">
          <Link href="/koleksiyon" className="flex items-center gap-1 hover:text-ink">
            <ArrowLeft className="size-3.5" /> Koleksiyon
          </Link>
          <span>/</span>
          <Link href={`/koleksiyon?kategori=${product.category}`} className="hover:text-ink">
            {category?.name}
          </Link>
          <span>/</span>
          <span className="text-ink">{product.name}</span>
        </nav>
      </div>

      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 py-10 md:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
        <Reveal y={16}>
          <ProductGallery images={product.images} name={product.name} />
        </Reveal>

        <div className="lg:sticky lg:top-28 lg:self-start">
          <Reveal>
            <div className="flex items-center gap-3">
              <p className="eyebrow">{category?.name}</p>
              {product.isNew && (
                <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ivory">
                  Yeni
                </span>
              )}
            </div>
            <h1 className="mt-4 font-display text-6xl font-light md:text-7xl">{product.name}</h1>
            <p className="mt-2 text-sm uppercase tracking-[0.2em] text-muted">{product.style} çizgi</p>
            <p className="mt-8 leading-relaxed text-ink-soft/85">{product.description}</p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 border-t border-ink/10 pt-8">
              <p className="eyebrow">Renk Seçenekleri</p>
              <div className="mt-4 flex flex-wrap gap-4">
                {product.colors.map((name) => (
                  <span key={name} className="flex items-center gap-2 text-sm text-ink-soft">
                    <span
                      className="size-6 rounded-full border border-ink/10"
                      style={{ background: colors.find((c) => c.name === name)?.hex }}
                    />
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8 grid gap-8 border-t border-ink/10 pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow">Takım İçeriği</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  {product.pieces.map((piece, i) => (
                    <li key={piece + i} className="flex items-center gap-2">
                      <span className="size-1 rounded-full bg-accent" /> {piece}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="eyebrow">Malzeme</p>
                <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                  {product.materials.map((m) => (
                    <li key={m} className="flex items-center gap-2">
                      <Check className="size-3.5 text-accent" /> {m}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-10 rounded-sm bg-sand p-6">
              <p className="font-display text-2xl">Fiyat ve stok bilgisi için</p>
              <p className="mt-1 text-sm text-muted">Danışmanlarımız size özel kampanya ve ödeme seçeneklerini paylaşsın.</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a
                  href={`${store.whatsapp}?text=${whatsappText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-1 items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-sm font-medium text-ivory transition-colors hover:bg-accent"
                >
                  <MessageCircle className="size-4" /> WhatsApp&apos;tan Sor
                </a>
                <a
                  href={store.phoneHref}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-4 text-sm font-medium transition-colors hover:bg-ink hover:text-ivory"
                >
                  <Phone className="size-4" /> Hemen Ara
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10">
          <div className="flex items-end justify-between gap-6">
            <h2 className="font-display text-4xl font-light md:text-5xl">Bunları da sevebilirsiniz</h2>
            <Link href="/koleksiyon" className="link-underline hidden items-center gap-2 text-sm font-medium sm:inline-flex">
              Tümü <ArrowUpRight className="size-4" />
            </Link>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </section>
      )}
    </>
  );
};

const ProductSkeleton = () => (
  <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-24 pt-36 md:px-10 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
    <div className="aspect-[4/5] animate-pulse rounded-sm bg-sand" />
    <div className="space-y-4">
      <div className="h-4 w-32 animate-pulse rounded bg-sand" />
      <div className="h-16 w-64 animate-pulse rounded bg-sand" />
      <div className="h-24 w-full animate-pulse rounded bg-sand" />
    </div>
  </div>
);

export default function ProductPage({ params }: PageProps<"/koleksiyon/[slug]">) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}
