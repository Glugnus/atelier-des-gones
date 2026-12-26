import Image from "next/image";
import { HighlightCard } from "@/components/ui/highlight-card";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface HeroVisualProps {
  lang: Locale;
  copy: Dictionary["hero"];
}

export function HeroVisual({ lang, copy }: HeroVisualProps) {
  return (
    <div className="lg:col-span-6">
      <div className="relative mx-auto max-w-lg lg:max-w-none">
        {/* Repères d'équerre — signature précision d'établi */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -left-2.5 -top-2.5 hidden h-5 w-5 border-l border-t border-wood/50 sm:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2.5 -top-2.5 hidden h-5 w-5 border-r border-t border-wood/50 sm:block"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-2.5 -right-2.5 hidden h-5 w-5 border-b border-r border-wood/50 sm:block"
        />

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-border bg-walnut shadow-sm">
          <Image
            src="/images/creations/porte-atelier.jpg"
            alt="Porte coulissante en bois massif live edge façonnée à L'Atelier des Gônes"
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-walnut/90 via-walnut/20 to-transparent"
          />
          <div className="relative flex h-full flex-col justify-between p-8 sm:p-10">
            <div className="flex items-center justify-end">
              <span className="rounded-sm border border-gold/40 bg-walnut/80 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-gold backdrop-blur-sm">
                {copy.materials}
              </span>
            </div>

            <div className="space-y-3 border-t border-canvas/20 pt-5">
              <p className="font-serif text-2xl italic leading-snug text-canvas sm:text-3xl">
                {copy.quote}
              </p>
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-canvas/75">
                {copy.quoteAuthor}
              </p>
            </div>
          </div>
        </div>

        <HighlightCard
          eyebrow={copy.highlightEyebrow}
          title={copy.highlightTitle}
          href={withLocale(lang, "/boutique")}
          className="mt-4 sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:w-72"
        />
      </div>
    </div>
  );
}
