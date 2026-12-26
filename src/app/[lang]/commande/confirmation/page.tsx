import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Section } from "@/components/ui/section";
import { ClearCartOnMount } from "@/features/cart/components/clear-cart-on-mount";
import { hasLocale, withLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/commande/confirmation">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return {
    title: dict.orderConfirmation.metaTitle,
    robots: { index: false },
  };
}

export default async function OrderConfirmationPage({
  params,
}: PageProps<"/[lang]/commande/confirmation">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const copy = dict.orderConfirmation;

  return (
    <Section tone="canvas">
      <ClearCartOnMount />

      <div className="mx-auto max-w-xl rounded-2xl border border-border bg-surface p-10 text-center sm:p-14">
        <CheckCircle2
          className="mx-auto h-12 w-12 text-accent"
          strokeWidth={1.5}
        />
        <h1 className="mt-5 font-serif text-3xl font-medium text-ink sm:text-4xl">
          {copy.title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
          {copy.description}
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={withLocale(lang, "/boutique")} variant="primary">
            {copy.backToShop}
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
          </ButtonLink>
          <ButtonLink href={withLocale(lang, "/")} variant="secondary">
            {copy.backHome}
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
