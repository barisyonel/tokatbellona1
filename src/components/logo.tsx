import Link from "next/link";
import { cn } from "@/lib/cn";

export const Logo = ({ light = false, className }: { light?: boolean; className?: string }) => (
  <Link href="/" aria-label="Bellona Tokat ana sayfa" className={cn("group flex flex-col leading-none", className)}>
    <span
      className={cn(
        "font-display text-[28px] font-medium tracking-[0.18em] transition-colors duration-500",
        light ? "text-ivory" : "text-ink",
      )}
    >
      BELLONA
    </span>
    <span className={cn("mt-1 flex items-center gap-2 text-[9px] font-semibold tracking-[0.5em]", light ? "text-accent-light" : "text-accent")}>
      <span className="h-px w-4 bg-current transition-all duration-500 group-hover:w-7" />
      TOKAT
    </span>
  </Link>
);
