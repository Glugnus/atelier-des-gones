import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { WoodGrainPattern } from "@/components/ui/wood-grain-pattern";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface AtelierStorySectionProps {
  lang: Locale;
  copy: Dictionary["atelierStory"];
}

export function AtelierStorySection({ lang, copy }: AtelierStorySectionProps) {
  const pillars = [copy.pillar1, copy.pillar2, copy.pillar3];

  return (
    <Section tone="dark" className="relative overflow-hidden">
      <WoodGrainPattern className="pointer-events-none absolute inset-0 h-full w-full text-canvas/[0.06]" />
      <div className="relative grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Visuel gauche : le geste à l'atelier */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm border border-gold/25 bg-canvas/5">
            <Image
              src="/images/creations/detail-table-oceane.jpg"
              alt="Détail du grain du bois massif et résine à L'Atelier des Gônes"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
            />
            <div className="relative flex h-full flex-col justify-end p-8">
              <p className="border-l-2 border-gold pl-4 font-serif text-2xl italic text-canvas">
                {copy.photoQuote}
              </p>
            </div>
          </div>
        </div>

        {/* Récit droite */}
        <div className="lg:col-span-7">
          <Badge>{copy.eyebrow}</Badge>

          <h2 className="mt-4 font-serif text-3xl font-medium leading-tight tracking-tight text-canvas sm:text-4xl lg:text-5xl">
            {copy.title}
          </h2>

          <p className="mt-6 text-base leading-relaxed text-canvas/75">
            {copy.paragraph1}
          </p>
          <p className="mt-4 text-base leading-relaxed text-canvas/75">
            {copy.paragraph2}
          </p>

          <dl className="mt-8 grid grid-cols-1 gap-6 border-t border-canvas/10 pt-8 sm:grid-cols-3">
            {pillars.map((pillar) => (
              <div key={pillar.title}>
                <dt className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-gold">
                  {pillar.title}
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-canvas/70">
                  {pillar.text}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <ButtonLink href={withLocale(lang, "/atelier")} variant="gold">
              {copy.storyCta}
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </ButtonLink>

            <ButtonLink
              href={withLocale(lang, "/boutique?categorie=sport-auto")}
              variant="outline"
              className="border-canvas/20 text-canvas hover:border-gold hover:bg-gold hover:text-ink"
            >
              {copy.motorsportCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </Section>
  );
}
