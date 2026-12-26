import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { getProductBySlug, getProducts } from "@/features/shop/api/products";
import { ProductCard } from "@/features/shop/components/product-card";
import { ProductDetails } from "@/features/shop/components/product-details";
import { hasLocale, withLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/boutique/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};

  const product = await getProductBySlug(slug);
  if (!product) return {};

  return {
    title: product.name[lang],
    description: product.description[lang],
  };
}

export default async function ProductDetailPage({
  params,
}: PageProps<"/[lang]/boutique/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();

  const [product, allProducts, dict] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
    getDictionary(lang),
  ]);
  if (!product) notFound();

  const relatedProducts = allProducts.filter((p) => p.id !== product.id).slice(
    0,
    3
  );

  return (
    <>
      <Section tone="canvas" className="pt-10 lg:pt-14">
        <Link
          href={withLocale(lang, "/boutique")}
          className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
          {dict.productDetail.backToShop}
        </Link>

        <div className="mt-8 grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Visuel produit */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-surface-muted">
              <Image
                src={product.image}
                alt={product.name[lang]}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
                className="object-cover"
              />
            </div>
          </div>

          {/* Informations & ajout panier */}
          <div className="lg:col-span-6">
            <ProductDetails
              product={product}
              lang={lang}
              copy={dict.productDetail}
              inStockLabel={dict.featuredProducts.inStock}
              outOfStockLabel={dict.featuredProducts.outOfStock}
            />
          </div>
        </div>
      </Section>

      {/* Autres pièces de l'atelier */}
      <Section tone="muted">
        <SectionHeading
          eyebrow={dict.productDetail.relatedEyebrow}
          title={dict.productDetail.relatedTitle}
          actionLabel={dict.featuredProducts.viewAll}
          actionHref={withLocale(lang, "/boutique")}
        />

        <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProducts.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              lang={lang}
              inStockLabel={dict.featuredProducts.inStock}
              outOfStockLabel={dict.featuredProducts.outOfStock}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
