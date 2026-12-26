import type { SanityImageSource } from "@sanity/image-url";
import { buildSanityImageUrl, getSanityClient } from "@/lib/sanity/client";
import {
  FEATURED_PRODUCTS,
  getProductBySlug as getMockProductBySlug,
  MOCK_PRODUCTS,
} from "../data/mock-products";
import type { LocalizedText, Product, ProductCategory } from "../types";

interface SanityProductDoc {
  _id: string;
  slug: string;
  category: ProductCategory;
  name?: Partial<LocalizedText>;
  wood?: Partial<LocalizedText>;
  description?: Partial<LocalizedText>;
  dimensions?: string;
  priceEur?: number;
  stockQuantity?: number;
  inStock?: boolean;
  mainImage?: SanityImageSource;
}

const PRODUCT_FIELDS = `
  _id,
  "slug": slug.current,
  category,
  name,
  wood,
  description,
  dimensions,
  priceEur,
  stockQuantity,
  inStock,
  mainImage
`;

function normalizeLocalized(value?: Partial<LocalizedText>): LocalizedText {
  const fr = value?.fr ?? value?.en ?? "";
  const en = value?.en || fr;
  return { fr, en };
}

function mapSanityProduct(doc: SanityProductDoc): Product {
  const image =
    (doc.mainImage ? buildSanityImageUrl(doc.mainImage, 1200) : null) ??
    "/images/creations/planche-billot.jpg";

  const stockQuantity =
    typeof doc.stockQuantity === "number"
      ? Math.max(0, doc.stockQuantity)
      : doc.inStock
        ? 1
        : 0;

  return {
    id: doc._id,
    slug: doc.slug,
    category: doc.category,
    name: normalizeLocalized(doc.name),
    wood: normalizeLocalized(doc.wood),
    description: normalizeLocalized(doc.description),
    dimensions: doc.dimensions ?? "",
    priceEur: doc.priceEur ?? 0,
    stockQuantity,
    inStock: stockQuantity > 0,
    image,
  };
}

export async function getProducts(
  category?: ProductCategory
): Promise<Product[]> {
  const client = getSanityClient();

  if (client) {
    try {
      const query = category
        ? `*[_type == "product" && category == $category] | order(_createdAt desc) { ${PRODUCT_FIELDS} }`
        : `*[_type == "product"] | order(_createdAt desc) { ${PRODUCT_FIELDS} }`;

      const docs = await client.fetch<SanityProductDoc[]>(
        query,
        category ? { category } : {},
        { next: { revalidate: 60 } }
      );

      if (docs.length > 0) {
        return docs.map(mapSanityProduct);
      }
    } catch (error) {
      console.error("[Sanity] getProducts fallback to mocks:", error);
    }
  }

  return category
    ? MOCK_PRODUCTS.filter((p) => p.category === category)
    : MOCK_PRODUCTS;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  const products = await getProducts();
  return products.length > 0 ? products.slice(0, 4) : FEATURED_PRODUCTS;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const client = getSanityClient();

  if (client) {
    try {
      const doc = await client.fetch<SanityProductDoc | null>(
        `*[_type == "product" && slug.current == $slug][0] { ${PRODUCT_FIELDS} }`,
        { slug },
        { next: { revalidate: 60 } }
      );

      if (doc) return mapSanityProduct(doc);
    } catch (error) {
      console.error("[Sanity] getProductBySlug fallback to mocks:", error);
    }
  }

  return getMockProductBySlug(slug) ?? null;
}
