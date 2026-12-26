import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getFeaturedProducts } from "@/features/shop/api/products";
import { ProductCard } from "@/features/shop/components/product-card";
import { withLocale, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/get-dictionary";

interface FeaturedProductsSectionProps {
  lang: Locale;
  copy: Dictionary["featuredProducts"];
}

export async function FeaturedProductsSection({
  lang,
  copy,
}: FeaturedProductsSectionProps) {
  const products = await getFeaturedProducts();

  return (
    <Section tone="canvas">
      <SectionHeading
        eyebrow={copy.eyebrow}
        title={copy.title}
        description={copy.description}
        actionLabel={copy.viewAll}
        actionHref={withLocale(lang, "/boutique")}
      />

      <div className="mt-12 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            lang={lang}
            inStockLabel={copy.inStock}
            outOfStockLabel={copy.outOfStock}
          />
        ))}
      </div>
    </Section>
  );
}
