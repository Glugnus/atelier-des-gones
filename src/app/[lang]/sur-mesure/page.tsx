import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getBespokeProjects } from "@/features/bespoke/api/projects";
import { BespokeCard } from "@/features/bespoke/components/bespoke-card";
import { QuoteForm } from "@/features/bespoke/components/quote-form";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/sur-mesure">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return {
    title: dict.bespokePage.metaTitle,
    description: dict.bespokePage.metaDescription,
  };
}

export default async function BespokePage({
  params,
}: PageProps<"/[lang]/sur-mesure">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const [dict, projects] = await Promise.all([
    getDictionary(lang),
    getBespokeProjects(),
  ]);
  const copy = dict.bespokePage;

  return (
    <>
      {/* Galerie réalisations */}
      <Section tone="canvas">
        <SectionHeading
          eyebrow={copy.eyebrow}
          title={copy.title}
          description={copy.description}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {projects.map((project) => (
            <BespokeCard key={project.id} project={project} lang={lang} />
          ))}
        </div>
      </Section>

      {/* Process en 3 étapes */}
      <Section tone="dark">
        <SectionHeading
          eyebrow={copy.processEyebrow}
          title={copy.processTitle}
          theme="dark"
        />

        <ol className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {copy.steps.map((step, index) => (
            <li
              key={step.title}
              className="rounded-2xl border border-canvas/10 bg-canvas/5 p-7"
            >
              <span className="font-serif text-3xl text-gold">
                0{index + 1}
              </span>
              <h3 className="mt-4 font-serif text-2xl font-medium text-canvas">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-canvas/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Formulaire de devis */}
      <Section id="devis" tone="muted">
        <div className="mx-auto max-w-3xl">
          <SectionHeading
            eyebrow={copy.formEyebrow}
            title={copy.formTitle}
            description={copy.formDescription}
          />

          <div className="mt-10">
            <QuoteForm copy={copy.form} />
          </div>
        </div>
      </Section>
    </>
  );
}
