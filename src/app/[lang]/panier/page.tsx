import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { CartView } from "@/features/cart/components/cart-view";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/panier">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return {
    title: dict.cartPage.metaTitle,
    robots: { index: false },
  };
}

export default async function CartPage({ params }: PageProps<"/[lang]/panier">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <Section tone="canvas">
      <SectionHeading
        eyebrow={dict.cartPage.eyebrow}
        title={dict.cartPage.title}
      />
      <CartView lang={lang} copy={dict.cartPage} />
    </Section>
  );
}
