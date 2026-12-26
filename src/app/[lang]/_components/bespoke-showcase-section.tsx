import { CtaBanner } from "@/components/ui/cta-banner";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedBespokeProjects } from "@/features/bespoke/api/projects";
import { BespokeCard } from "@/features/bespoke/components/bespoke-card";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface BespokeShowcaseSectionProps {
  lang: Locale;
  copy: Dictionary["bespokeShowcase"];
}

export async function BespokeShowcaseSection({
  lang,
  copy,
}: BespokeShowcaseSectionProps) {
  const projects = await getFeaturedBespokeProjects();

  return (
    <Section tone="muted">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        actionLabel={copy.viewAll}
        actionHref={withLocale(lang, "/sur-mesure")}
      />

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
        {projects.map((project) => (
          <BespokeCard key={project.id} project={project} lang={lang} />
        ))}
      </div>

      <CtaBanner
        title={copy.ctaTitle}
        description={copy.ctaDescription}
        actionLabel={copy.ctaButton}
        actionHref={withLocale(lang, "/sur-mesure#devis")}
        className="mt-14"
      />
    </Section>
  );
}
