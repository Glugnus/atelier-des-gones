import { Container } from "@/components/ui/container";
import { WoodGrainPattern } from "@/components/ui/wood-grain-pattern";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";
import { HeroContent } from "./hero-content";
import { HeroVisual } from "./hero-visual";

interface HeroSectionProps {
  lang: Locale;
  copy: Dictionary["hero"];
}

export function HeroSection({ lang, copy }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-canvas">
      <WoodGrainPattern className="pointer-events-none absolute inset-0 h-full w-full text-wood/[0.09]" />
      <Container className="relative pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <HeroContent lang={lang} copy={copy} />
          <HeroVisual lang={lang} copy={copy} />
        </div>
      </Container>
    </section>
  );
}
