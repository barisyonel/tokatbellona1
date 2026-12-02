"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { heroImage } from "@/lib/data";

const ease = [0.22, 1, 0.36, 1] as const;
const lines = ["Zamansız tasarım,", "evinizin", "en güzel hâli."];

export const Hero = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <motion.div
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease }}
          className="absolute inset-0"
        >
          <Image src={heroImage} alt="Bellona salon dekorasyonu" fill priority sizes="100vw" className="object-cover" />
        </motion.div>
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/20 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/10 to-transparent" />

      <motion.div
        style={{ opacity: fade }}
        className="relative mx-auto flex h-full max-w-[1400px] flex-col justify-end px-5 pb-16 md:px-10 md:pb-24"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8, ease }}
          className="eyebrow !text-accent-light"
        >
          Bellona Tokat — 2026 Koleksiyonu
        </motion.p>

        <h1 className="mt-6 font-display text-[13vw] font-light leading-[0.95] text-ivory sm:text-7xl lg:text-[104px]">
          {lines.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className={`block ${i === 1 ? "italic text-accent-light" : ""}`}
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ delay: 0.5 + i * 0.12, duration: 1.1, ease }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        <div className="mt-10 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8, ease }}
            className="max-w-md text-[15px] leading-relaxed text-ivory/75"
          >
            Koltuk takımlarından yatak odalarına, Bellona&apos;nın konfor ve kalite anlayışını Tokat&apos;taki
            showroom&apos;umuzda birebir deneyimleyin.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.25, duration: 0.8, ease }}
            className="flex flex-wrap gap-3"
          >
            <Link
              href="/koleksiyon"
              className="group flex items-center gap-2 rounded-full bg-ivory px-7 py-4 text-sm font-medium text-ink transition-colors duration-300 hover:bg-accent-light"
            >
              Koleksiyonu Keşfet
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:rotate-45" />
            </Link>
            <Link
              href="/iletisim"
              className="rounded-full border border-ivory/30 px-7 py-4 text-sm font-medium text-ivory backdrop-blur-sm transition-colors duration-300 hover:bg-ivory/10"
            >
              Mağazayı Ziyaret Et
            </Link>
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.3em] text-ivory/60 md:flex"
      >
        Kaydır
        <motion.span animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ArrowDown className="size-3.5" />
        </motion.span>
      </motion.div>
    </section>
  );
};
