import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProducts } from "@/features/shop/api/products";
import { CategoryFilters } from "@/features/shop/components/category-filters";
import { ProductCard } from "@/features/shop/components/product-card";
import { isProductCategory } from "@/features/shop/types";
import { hasLocale, withLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/boutique">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};

  const dict = await getDictionary(lang);
  return {
    title: dict.shop.metaTitle,
    description: dict.shop.metaDescription,
  };
}

export default async function ShopPage({
  params,
  searchParams,
}: PageProps<"/[lang]/boutique">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const { categorie } = await searchParams;
  const rawCategory = Array.isArray(categorie) ? categorie[0] : categorie;
  const activeCategory =
    rawCategory && isProductCategory(rawCategory) ? rawCategory : undefined;

  const products = await getProducts(activeCategory);

  return (
    <Section tone="canvas">
      <SectionHeading
        eyebrow={dict.shop.eyebrow}
        title={dict.shop.title}
        description={dict.shop.description}
      />

      <div className="mt-8 flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-center">
        <CategoryFilters
          lang={lang}
          activeCategory={activeCategory}
          labels={dict.shop.categories}
        />
        <p className="text-xs text-ink-muted">
          {products.length} {products.length > 1 ? dict.shop.itemsCountPlural : dict.shop.itemsCountSingular}
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            lang={lang}
            inStockLabel={dict.featuredProducts.inStock}
            outOfStockLabel={dict.featuredProducts.outOfStock}
          />
        ))}
      </div>

      <CtaBanner
        title={dict.bespokeShowcase.ctaTitle}
        description={dict.bespokeShowcase.ctaDescription}
        actionLabel={dict.bespokeShowcase.ctaButton}
        actionHref={withLocale(lang, "/sur-mesure#devis")}
        className="mt-20"
      />
    </Section>
  );
}
