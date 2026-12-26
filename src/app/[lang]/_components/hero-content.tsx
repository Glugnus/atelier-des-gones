import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface HeroContentProps {
  lang: Locale;
  copy: Dictionary["hero"];
}

export function HeroContent({ lang, copy }: HeroContentProps) {
  return (
    <div className="lg:col-span-6">
      <Badge>{copy.eyebrow}</Badge>

      <h1 className="mt-6 font-serif text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
        {copy.titleStart}{" "}
        <span className="italic text-accent">{copy.titleAccent}</span>.
      </h1>

      <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
        {copy.description}
      </p>

      <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
        <ButtonLink href={withLocale(lang, "/boutique")} variant="primary">
          {copy.primaryCta}
          <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
        </ButtonLink>

        <ButtonLink href={withLocale(lang, "/sur-mesure")} variant="secondary">
          {copy.secondaryCta}
        </ButtonLink>
      </div>

      <p className="mt-6 text-xs text-ink-muted">{copy.footnote}</p>
    </div>
  );
}
