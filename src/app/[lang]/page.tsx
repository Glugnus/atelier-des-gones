import { notFound } from "next/navigation";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { AtelierStorySection } from "./_components/atelier-story-section";
import { BespokeShowcaseSection } from "./_components/bespoke-showcase-section";
import { FeaturedProductsSection } from "./_components/featured-products-section";
import { HeroSection } from "./_components/hero-section";
import { ReassuranceBar } from "./_components/reassurance-bar";

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);

  return (
    <>
      <HeroSection lang={lang} copy={dict.hero} />
      <ReassuranceBar copy={dict.reassurance} />
      <FeaturedProductsSection lang={lang} copy={dict.featuredProducts} />
      <AtelierStorySection lang={lang} copy={dict.atelierStory} />
      <BespokeShowcaseSection lang={lang} copy={dict.bespokeShowcase} />
    </>
  );
}
