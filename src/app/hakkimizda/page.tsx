import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { ParallaxImage } from "@/components/parallax-image";
import { Reveal } from "@/components/reveal";
import { Counter } from "@/components/counter";
import { categories, showroomImage, storyImage } from "@/lib/data";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description: "Bellona Tokat: kişiye özel danışmanlık, özenli teslimat ve Bellona kalitesi.",
};

const values = [
  { no: "01", title: "Dinlemek", text: "Her ev farklıdır. Önce yaşam tarzınızı, alışkanlıklarınızı ve hayallerinizi dinleriz." },
  { no: "02", title: "Tasarlamak", text: "Ölçülerinize ve zevkinize uygun kombinasyonları birlikte planlar, kumaş ve renkleri seçeriz." },
  { no: "03", title: "Teslim Etmek", text: "Kendi ekibimizle özenli teslimat ve kurulum yapar, eviniz hazır olana kadar yanınızda oluruz." },
  { no: "04", title: "Yanınızda Olmak", text: "Satış sonrası destek ve garanti süreçlerinde tek telefon uzağınızdayız." },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="Hakkımızda"
        title="Bir evi yuva yapan detaylar"
        text="Bellona Tokat, Türkiye'nin köklü mobilya markalarından Bellona'nın kalite ve tasarım anlayışını Tokat'a taşıyan yetkili satış mağazasıdır."
      />

      <ParallaxImage src={showroomImage} alt="Bellona Tokat mağazası" className="mx-5 h-[70vh] min-h-[420px] rounded-sm md:mx-10" />

      <section className="mx-auto grid max-w-[1400px] gap-14 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
        <Reveal>
          <p className="font-display text-4xl font-light leading-snug md:text-5xl">
            &ldquo;Mobilya, bir evin en sessiz ama en çok hissedilen parçasıdır. Biz bu hissi doğru kurmak için
            buradayız.&rdquo;
          </p>
        </Reveal>
        <Reveal delay={0.15} className="space-y-6 leading-relaxed text-ink-soft/85">
          <p>
            Showroom&apos;umuzda koltuk takımlarından yatak odalarına, yemek odalarından genç odalarına kadar geniş bir
            koleksiyonu bir arada sunuyoruz. Ürünlerimizi dokunarak, oturarak ve yaşayarak deneyimlemeniz için
            ferah bir sergi alanı tasarladık.
          </p>
          <p>
            Uzman danışmanlarımız, evinizin ölçülerine ve yaşam tarzınıza uygun en doğru seçimi yapmanız için
            yanınızda. Ücretsiz keşif hizmetimizle evinize gelir, yerleşim önerileri sunarız.
          </p>
          <dl className="grid grid-cols-3 gap-6 border-t border-ink/15 pt-8">
            {[
              { to: 15, suffix: "+", label: "Yıl" },
              { to: 10000, suffix: "+", label: "Mutlu ev" },
              { to: categories.length, suffix: "", label: "Ana kategori" },
            ].map((s) => (
              <div key={s.label}>
                <dt className="font-display text-4xl text-ink">
                  <Counter to={s.to} suffix={s.suffix} />
                </dt>
                <dd className="mt-1 text-xs uppercase tracking-[0.2em] text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>

      <section className="bg-ink text-ivory">
        <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-32">
          <Reveal>
            <p className="eyebrow !text-accent-light">Yaklaşımımız</p>
            <h2 className="mt-4 max-w-2xl font-display text-5xl font-light leading-[1.05] md:text-6xl">
              Seçimden kuruluma, dört adımda yanınızdayız.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal key={v.no} delay={i * 0.1} className="border-t border-ivory/15 pt-6">
                <span className="font-display text-5xl text-accent-light">{v.no}</span>
                <h3 className="mt-6 font-display text-3xl">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory/60">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 py-24 md:grid-cols-2 md:px-10 md:py-32">
        <ParallaxImage src={storyImage} alt="Salon dekorasyonu" className="aspect-square rounded-sm" sizes="50vw" />
        <Reveal>
          <p className="eyebrow">Ziyaret</p>
          <h2 className="mt-4 font-display text-5xl font-light leading-[1.05]">Showroom&apos;umuzda tanışalım</h2>
          <p className="mt-6 max-w-md leading-relaxed text-ink-soft/80">
            Size özel ayıracağımız zamanda, tüm koleksiyonu birlikte gezelim ve evinize en uygun parçaları seçelim.
          </p>
          <Link
            href="/iletisim"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-sm font-medium text-ivory transition-colors hover:bg-accent"
          >
            İletişime Geç <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" />
          </Link>
        </Reveal>
      </section>
    </>
  );
}
