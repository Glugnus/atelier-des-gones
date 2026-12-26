import type { SanityImageSource } from "@sanity/image-url";
import type { LocalizedText } from "@/features/shop/types";
import { buildSanityImageUrl, getSanityClient } from "@/lib/sanity/client";
import {
  FEATURED_BESPOKE_PROJECTS,
  MOCK_BESPOKE_PROJECTS,
  type BespokeProject,
} from "../data/mock-projects";

interface SanityBespokeDoc {
  _id: string;
  category: LocalizedText;
  title: LocalizedText;
  materials: LocalizedText;
  mainImage?: SanityImageSource;
}

function mapSanityProject(doc: SanityBespokeDoc): BespokeProject {
  const image =
    (doc.mainImage ? buildSanityImageUrl(doc.mainImage, 1200) : null) ??
    "/images/creations/table-auriane.jpg";

  return {
    id: doc._id,
    category: doc.category,
    title: doc.title,
    materials: doc.materials,
    image,
  };
}

export async function getBespokeProjects(): Promise<BespokeProject[]> {
  const client = getSanityClient();

  if (client) {
    try {
      const docs = await client.fetch<SanityBespokeDoc[]>(
        `*[_type == "bespokeProject"] | order(_createdAt desc) {
          _id,
          category,
          title,
          materials,
          mainImage
        }`,
        {},
        { next: { revalidate: 60 } }
      );

      if (docs.length > 0) {
        return docs.map(mapSanityProject);
      }
    } catch (error) {
      console.error("[Sanity] getBespokeProjects fallback to mocks:", error);
    }
  }

  return MOCK_BESPOKE_PROJECTS;
}

export async function getFeaturedBespokeProjects(): Promise<BespokeProject[]> {
  const projects = await getBespokeProjects();
  return projects.length > 0 ? projects.slice(0, 3) : FEATURED_BESPOKE_PROJECTS;
}
