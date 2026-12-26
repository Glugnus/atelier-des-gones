import type { LocalizedText } from "@/features/shop/types";

export interface BespokeProject {
  id: string;
  title: LocalizedText;
  materials: LocalizedText;
  category: LocalizedText;
  image: string;
}

export const MOCK_BESPOKE_PROJECTS: BespokeProject[] = [
  {
    id: "bespoke-1",
    category: { fr: "Table sur mesure", en: "Custom table" },
    title: {
      fr: "Table rivière Auriane — Bois & résine noire",
      en: "Auriane River Table — Solid Wood & Black Resin",
    },
    materials: {
      fr: "Bois massif live edge · Résine noire · Acier",
      en: "Live-edge solid wood · Black resin · Steel",
    },
    image: "/images/creations/table-auriane.jpg",
  },
  {
    id: "bespoke-2",
    category: { fr: "Mobilier salon", en: "Living room" },
    title: {
      fr: "Meuble TV Basalte — Bois brut & métal",
      en: "Basalte Media Unit — Live-Edge Wood & Steel",
    },
    materials: {
      fr: "Plateau bois brut · Structure acier noir",
      en: "Live-edge slab · Black steel frame",
    },
    image: "/images/creations/meuble-tv-basalte.jpg",
  },
  {
    id: "bespoke-3",
    category: { fr: "Agencement", en: "Interior fitting" },
    title: {
      fr: "Verrière intérieure Laura — Bois & verre",
      en: "Laura Interior Partition — Solid Wood & Glass",
    },
    materials: {
      fr: "Bois massif · Soubassement sur mesure",
      en: "Solid timber · Custom paneled base",
    },
    image: "/images/creations/verriere-laura.webp",
  },
  {
    id: "bespoke-4",
    category: { fr: "Table sur mesure", en: "Custom table" },
    title: {
      fr: "Table Océane — Chêne & résine bleue",
      en: "Océane Table — Solid Oak & Blue Resin",
    },
    materials: {
      fr: "Chêne massif · Résine époxy bleue",
      en: "Solid oak · Deep blue epoxy resin",
    },
    image: "/images/creations/table-oceane.jpg",
  },
  {
    id: "bespoke-5",
    category: { fr: "Agencement", en: "Interior fitting" },
    title: {
      fr: "Claustra Alix — Niches & banc d’entrée",
      en: "Alix Wood Screen — Entryway Bench & Niches",
    },
    materials: {
      fr: "Bois massif · Ajustement au millimètre",
      en: "Solid wood · Millimeter-precise fit",
    },
    image: "/images/creations/claustra-alix.jpg",
  },
  {
    id: "bespoke-6",
    category: { fr: "Escalier", en: "Staircase" },
    title: {
      fr: "Escalier Corentin — Marches bois & acier",
      en: "Corentin Staircase — Timber Treads & Steel",
    },
    materials: {
      fr: "Marches bois massif · Limon central acier",
      en: "Solid wood treads · Central steel stringer",
    },
    image: "/images/creations/escalier-corentin.jpg",
  },
];

export const FEATURED_BESPOKE_PROJECTS = MOCK_BESPOKE_PROJECTS.slice(0, 3);
