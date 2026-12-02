import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Ruler, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Instagram } from "@/components/instagram-icon";
import { Hero } from "@/components/hero";
import { Reveal, SplitHeading } from "@/components/reveal";
import { ProductCard } from "@/components/product-card";
import { ParallaxImage } from "@/components/parallax-image";
import { Counter } from "@/components/counter";
import { categories, products, showroomImage, store, storyImage } from "@/lib/data";

const services = [
  { icon: Ruler, title: "Ücretsiz Keşif & Ölçü", text: "Uzman ekibimiz evinize gelir, alanınıza en uygun yerleşimi birlikte planlarız." },
  { icon: Truck, title: "Özenli Teslimat & Kurulum", text: "Tokat ve çevre ilçelere kendi ekibimizle teslimat ve montaj." },
  { icon: ShieldCheck, title: "Garantili Kalite", text: "Tüm ürünlerde Bellona güvencesi ve satış sonrası destek." },
  { icon: Sparkles, title: "Kişiye Özel Seçenekler", text: "Kumaş, renk ve modül seçenekleriyle size özel kombinasyonlar." },
];

const marqueeWords = ["Koltuk Takımları", "Köşe Takımları", "Yatak Odası", "Yemek Odası", "Genç Odası", "Berjer"];

export default function Home() {
  const featured = products.filter((p) => p.featured);
  const bento = ["md:col-span-7 md:row-span-2", "md:col-span-5", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"];

  return (
    <>
      <Hero />

      {/* Marquee */}
      <div className="overflow-hidden border-b border-ink/10 bg-ivory py-6">
        <div className="animate-marquee flex w-max gap-12 whitespace-nowrap">
          {[...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-3xl italic text-ink-soft/70">
              {w}
              <span className="size-1.5 rounded-full bg-accent" />
            </span>
          ))}
        </div>
      </div>

      {/* Kategoriler */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow">Koleksiyonlar</p>
            </Reveal>
            <SplitHeading
              text="Her oda için bir başyapıt"
              className="mt-4 max-w-xl font-display text-5xl font-light leading-[1.05] md:text-6xl"
            />
          </div>
          <Reveal delay={0.2}>
            <Link href="/koleksiyon" className="link-underline inline-flex items-center gap-2 text-sm font-medium">
              Tüm ürünleri gör <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-14 grid auto-rows-[260px] gap-4 md:grid-cols-12 md:auto-rows-[280px]">
          {categories.map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.06} className={bento[i]}>
              <Link
                href={`/koleksiyon?kategori=${c.slug}`}
                className="group relative block h-full overflow-hidden rounded-sm"
              >
                <Image
                  src={c.image}
                  alt={c.name}
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-lux)] group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent transition-opacity duration-500 group-hover:opacity-90" />
                <div className="absolute inset-x-6 bottom-6 flex items-end justify-between gap-4 text-ivory">
                  <div>
                    <span className="text-xs text-accent-light">0{i + 1}</span>
                    <h3 className="font-display text-3xl md:text-4xl">{c.name}</h3>
                    <p className="mt-2 max-w-xs text-sm text-ivory/0 transition-colors duration-500 group-hover:text-ivory/80">
                      {c.description}
                    </p>
                  </div>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full border border-ivory/40 transition-all duration-500 group-hover:border-ivory group-hover:bg-ivory group-hover:text-ink">
                    <ArrowUpRight className="size-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Hikâye */}
      <section className="bg-sand">
        <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
          <ParallaxImage src={storyImage} alt="Bellona showroom" className="aspect-[4/5] rounded-sm" sizes="50vw" />
          <div>
            <Reveal>
              <p className="eyebrow">Hikâyemiz</p>
            </Reveal>
            <SplitHeading
              text="Tokat'ın evlerine konfor taşıyoruz"
              className="mt-4 font-display text-5xl font-light leading-[1.05] md:text-6xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-8 max-w-lg leading-relaxed text-ink-soft/80">
                Bellona Tokat olarak, yalnızca mobilya satmıyoruz; ailelerin bir araya geldiği, dinlendiği ve
                anılar biriktirdiği alanları birlikte tasarlıyoruz. Her müşterimize kişisel danışmanlık sunuyor,
                seçimden kuruluma kadar her adımda yanında oluyoruz.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-ink/15 pt-8">
                {[
                  { to: 15, suffix: "+", label: "Yıllık deneyim" },
                  { to: 10000, suffix: "+", label: "Mutlu ev" },
                  { to: 500, suffix: "+", label: "Ürün seçeneği" },
                ].map((s) => (
                  <div key={s.label}>
                    <dt className="font-display text-4xl text-ink md:text-5xl">
                      <Counter to={s.to} suffix={s.suffix} />
                    </dt>
                    <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.4}>
              <Link
                href="/hakkimizda"
                className="group mt-10 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-medium text-ivory transition-colors hover:bg-accent"
              >
                Bizi Tanıyın
                <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Öne çıkanlar */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="eyebrow">Öne Çıkanlar</p>
            </Reveal>
            <SplitHeading
              text="Sezonun en çok sevilenleri"
              className="mt-4 max-w-xl font-display text-5xl font-light leading-[1.05] md:text-6xl"
            />
          </div>
          <Reveal delay={0.2}>
            <Link href="/koleksiyon" className="link-underline inline-flex items-center gap-2 text-sm font-medium">
              Koleksiyona git <ArrowUpRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08} className={i % 2 === 1 ? "lg:mt-16" : ""}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Hizmetler */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-28">
          <div className="grid gap-px overflow-hidden rounded-sm bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08} className="group bg-ink p-8 transition-colors duration-500 hover:bg-ink-bright">
                <s.icon className="size-7 text-accent-light transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.3} />
                <h3 className="mt-8 font-display text-2xl">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Showroom CTA */}
      <section className="relative">
        <ParallaxImage src={showroomImage} alt="Bellona Tokat showroom" className="h-[80vh] min-h-[520px]" strength={10} />
        <div className="absolute inset-0 bg-black/35" />
        <div className="absolute inset-0 mx-auto flex max-w-[1400px] items-center px-5 md:px-10">
          <div className="max-w-xl rounded-sm bg-ivory/95 p-8 backdrop-blur md:p-12">
            <p className="eyebrow">Showroom</p>
            <h2 className="mt-4 font-display text-4xl font-light leading-tight md:text-5xl">
              Dokunun, oturun, <em>hissedin.</em>
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-soft/80">
              Kumaşların dokusunu, minderlerin konforunu yerinde deneyimleyin. Size özel bir danışmanla randevu
              oluşturun, kahvemiz hazır.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/iletisim"
                className="rounded-full bg-ink px-7 py-4 text-sm font-medium text-ivory transition-colors hover:bg-accent"
              >
                Randevu Oluştur
              </Link>
              <a
                href={store.phoneHref}
                className="rounded-full border border-ink/20 px-7 py-4 text-sm font-medium transition-colors hover:bg-ink hover:text-ivory"
              >
                {store.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Instagram */}
      <section className="mx-auto max-w-[1400px] px-5 py-24 md:px-10">
        <div className="flex flex-col items-center text-center">
          <Instagram className="size-6 text-accent" strokeWidth={1.4} />
          <h2 className="mt-4 font-display text-4xl font-light md:text-5xl">{store.instagramHandle}</h2>
          <p className="mt-3 text-sm text-muted">Yeni gelenler ve ilham veren dekorasyonlar için bizi takip edin.</p>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-6">
          {products.slice(0, 6).map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <a
                href={store.instagram}
                target="_blank"
                rel="noreferrer"
                className="group relative block aspect-square overflow-hidden rounded-sm"
              >
                <Image
                  src={p.images[1] ?? p.images[0]}
                  alt={`${p.name} Instagram gönderisi`}
                  fill
                  sizes="(min-width: 768px) 16vw, 50vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 grid place-items-center bg-ink/0 text-ivory opacity-0 transition-all duration-500 group-hover:bg-ink/40 group-hover:opacity-100">
                  <Instagram className="size-6" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
