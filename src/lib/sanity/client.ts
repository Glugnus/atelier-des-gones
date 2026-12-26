import { createClient, type SanityClient } from "next-sanity";
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { isSanityConfigured, sanityEnv } from "./env";

let cachedClient: SanityClient | null = null;

export function getSanityClient(): SanityClient | null {
  if (!isSanityConfigured) return null;

  if (!cachedClient) {
    cachedClient = createClient({
      projectId: sanityEnv.projectId,
      dataset: sanityEnv.dataset,
      apiVersion: sanityEnv.apiVersion,
      useCdn: true,
    });
  }

  return cachedClient;
}

export function buildSanityImageUrl(
  source: SanityImageSource,
  width = 1200
): string | null {
  if (!isSanityConfigured) return null;

  const builder = createImageUrlBuilder({
    projectId: sanityEnv.projectId,
    dataset: sanityEnv.dataset,
  });

  return builder.image(source).width(width).auto("format").url();
}
