import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { colors, getCategory, type Product } from "@/lib/data";

export const ProductCard = ({ product, priority = false }: { product: Product; priority?: boolean }) => {
  const category = getCategory(product.category);
  return (
    <Link href={`/koleksiyon/${product.slug}`} className="group block">
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-sand">
        <Image
          src={product.images[0]}
          alt={`${product.name} ${category?.name ?? ""}`}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-all duration-[1.2s] ease-[var(--ease-lux)] group-hover:scale-105 group-hover:opacity-0"
        />
        {product.images[1] && (
          <Image
            src={product.images[1]}
            alt=""
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="scale-105 object-cover opacity-0 transition-all duration-[1.2s] ease-[var(--ease-lux)] group-hover:scale-100 group-hover:opacity-100"
          />
        )}
        <div className="absolute left-4 top-4 flex gap-2">
          {product.isNew && (
            <span className="rounded-full bg-ivory/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink backdrop-blur">
              Yeni
            </span>
          )}
          <span className="rounded-full bg-black/35 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-ivory backdrop-blur">
            {product.style}
          </span>
        </div>
        <span className="absolute bottom-4 right-4 grid size-11 translate-y-3 place-items-center rounded-full bg-ivory text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <ArrowUpRight className="size-4" />
        </span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">{category?.name}</p>
          <h3 className="mt-1 font-display text-3xl text-ink">{product.name}</h3>
        </div>
        <div className="mt-2 flex -space-x-1">
          {product.colors.map((name) => (
            <span
              key={name}
              title={name}
              className="size-4 rounded-full border-2 border-ivory"
              style={{ background: colors.find((c) => c.name === name)?.hex }}
            />
          ))}
        </div>
      </div>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{product.summary}</p>
    </Link>
  );
};
