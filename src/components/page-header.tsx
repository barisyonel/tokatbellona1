import { Reveal, SplitHeading } from "@/components/reveal";

export const PageHeader = ({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) => (
  <header className="mx-auto max-w-[1400px] px-5 pb-12 pt-36 md:px-10 md:pb-16 md:pt-44">
    <Reveal>
      <p className="eyebrow">{eyebrow}</p>
    </Reveal>
    <SplitHeading
      as="h1"
      text={title}
      className="mt-5 max-w-4xl font-display text-5xl font-light leading-[1.02] md:text-7xl lg:text-8xl"
    />
    {text && (
      <Reveal delay={0.3}>
        <p className="mt-8 max-w-xl leading-relaxed text-ink-soft/80">{text}</p>
      </Reveal>
    )}
  </header>
);
