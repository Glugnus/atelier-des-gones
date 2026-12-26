import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { hasLocale, withLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/atelier">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return {
    title: dict.atelierPage.metaTitle,
    description: dict.atelierPage.metaDescription,
  };
}

export default async function AtelierPage({
  params,
}: PageProps<"/[lang]/atelier">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const copy = dict.atelierPage;

  return (
    <>
      {/* Histoire & portrait sobre */}
      <Section tone="canvas">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-6">
            <SectionHeading eyebrow={copy.eyebrow} title={copy.title} />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink-muted">
              <p>{copy.paragraph1}</p>
              <p>{copy.paragraph2}</p>
              <p>{copy.paragraph3}</p>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-ink">
              <Image
                src="/images/creations/cave-fromage.jpg"
                alt="Cave à fromage en bois massif façonnée à la main"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/15 to-transparent"
              />
              <div className="relative flex h-full flex-col justify-end p-8 sm:p-10">
                <p className="border-l-2 border-gold pl-4 font-serif text-2xl italic text-canvas">
                  {copy.photoQuote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Valeurs */}
      <Section tone="muted">
        <SectionHeading
          eyebrow={copy.valuesEyebrow}
          title={copy.valuesTitle}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {copy.values.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-border bg-surface p-7"
            >
              <h3 className="font-serif text-2xl font-medium text-ink">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>

        <CtaBanner
          title={copy.ctaTitle}
          description={copy.ctaDescription}
          actionLabel={copy.ctaButton}
          actionHref={withLocale(lang, "/boutique")}
          className="mt-16"
        />
      </Section>
    </>
  );
}
