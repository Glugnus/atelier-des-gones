import type { Product } from "../types";

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "prod-1",
    slug: "planche-billot-bois-de-bout",
    category: "cuisine",
    name: {
      fr: "Planche billot — Bois de bout",
      en: "End-Grain Butcher Block Board",
    },
    wood: {
      fr: "Bois massif huilé · Finition alimentaire",
      en: "Oiled solid hardwood · Food-safe finish",
    },
    description: {
      fr: "Assemblage traditionnel en bois de bout particulièrement résistant aux coups de couteau, poncé finement et protégé à l'huile naturelle.",
      en: "Traditional end-grain construction that is gentle on knives, finely sanded and protected with food-safe natural oil.",
    },
    dimensions: "40 × 28 × 4 cm",
    priceEur: 78,
    stockQuantity: 3,
    inStock: true,
    image: "/images/creations/planche-billot.jpg",
  },
  {
    id: "prod-2",
    slug: "tableau-circuit-le-mans-led",
    category: "sport-auto",
    name: {
      fr: "Tableau étagère — Circuit du Mans LED",
      en: "LED Shelf Wall Art — Le Mans Circuit",
    },
    wood: {
      fr: "Bois massif & tracé rétro-éclairé LED",
      en: "Solid wood & backlit LED track layout",
    },
    description: {
      fr: "Le tracé mythique des 24 Heures du Mans sculpté dans le bois massif avec éclairage LED intégré et tablette dédiée à vos miniatures.",
      en: "The iconic 24 Hours of Le Mans circuit carved in solid wood with integrated LED backlighting and a shelf for scale models.",
    },
    dimensions: "60 × 38 × 12 cm",
    priceEur: 145,
    stockQuantity: 1,
    inStock: true,
    image: "/images/creations/circuit-le-mans.jpg",
  },
  {
    id: "prod-3",
    slug: "enseigne-prenom-bois-ardoise",
    category: "deco",
    name: {
      fr: "Enseigne prénom — Bois découpé & ardoise",
      en: "Custom Name Sign — Cut Wood & Slate",
    },
    wood: {
      fr: "Bois massif découpé · Cadre fond ardoise",
      en: "Precision-cut solid wood · Slate frame",
    },
    description: {
      fr: "Une pièce décorative personnalisable découpée à la main dans le bois massif et montée sur un fond ardoise encadré. Idéale pour une chambre ou un cadeau de naissance.",
      en: "A customizable handcrafted wall piece cut from solid wood and mounted on a framed slate backdrop. Ideal for a nursery or thoughtful gift.",
    },
    dimensions: "35 × 18 × 2 cm",
    priceEur: 54,
    stockQuantity: 4,
    inStock: true,
    image: "/images/creations/enseigne-bois-ardoise.jpg",
  },
  {
    id: "prod-4",
    slug: "planche-apero-riviere-resine-noire",
    category: "cuisine",
    name: {
      fr: "Planche apéro — Bois brut & résine noire",
      en: "Serving Board — Live Edge & Black Resin",
    },
    wood: {
      fr: "Bois massif live edge · Résine noire",
      en: "Live-edge solid wood · Black resin river",
    },
    description: {
      fr: "Bords naturels, poignée sculptée et rivière de résine noire satinée : chaque planche possède un veinage unique pour vos apéritifs.",
      en: "Natural live edges, sculpted handle and satin black resin river: every serving board has its own unmistakable grain.",
    },
    dimensions: "48 × 22 × 2,5 cm",
    priceEur: 85,
    stockQuantity: 2,
    inStock: true,
    image: "/images/creations/planche-apero-resine.jpg",
  },
  {
    id: "prod-5",
    slug: "tableau-circuit-monaco-led",
    category: "sport-auto",
    name: {
      fr: "Tableau étagère — Circuit de Monaco LED",
      en: "LED Shelf Wall Art — Monaco Circuit",
    },
    wood: {
      fr: "Bois massif & éclairage LED blanc",
      en: "Solid wood & white LED backlighting",
    },
    description: {
      fr: "Le tracé urbain de Monaco mis en lumière dans le bois massif, accompagné d'une tablette sur mesure pour exposer vos modèles réduits.",
      en: "The famous Monaco street circuit illuminated in solid wood, complete with a display shelf for your favorite scale cars.",
    },
    dimensions: "58 × 35 × 12 cm",
    priceEur: 138,
    stockQuantity: 1,
    inStock: true,
    image: "/images/creations/circuit-monaco.jpg",
  },
  {
    id: "prod-6",
    slug: "coffret-montres-bois-grave",
    category: "deco",
    name: {
      fr: "Coffret à montres — Bois massif gravé",
      en: "Watch Display Box — Engraved Solid Wood",
    },
    wood: {
      fr: "Bois massif · Compartiments & gravure",
      en: "Solid wood · Compartments & engraving",
    },
    description: {
      fr: "Boîte de présentation pour montres façonnée à l'atelier, personnalisable par gravure fine pour un cadeau durable et singulier.",
      en: "Workshop-crafted watch presentation box with custom compartments and fine engraving for a lasting, personal gift.",
    },
    dimensions: "28 × 18 × 10 cm",
    priceEur: 92,
    stockQuantity: 2,
    inStock: true,
    image: "/images/creations/coffret-montres.jpg",
  },
];

export const FEATURED_PRODUCTS = MOCK_PRODUCTS.slice(0, 4);

export function getProductBySlug(slug: string): Product | undefined {
  return MOCK_PRODUCTS.find((product) => product.slug === slug);
}
