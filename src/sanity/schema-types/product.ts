export const productType = {
  name: "product",
  title: "Produit Boutique",
  type: "document",
  fields: [
    {
      name: "name",
      title: "Nom du produit",
      type: "localizedString",
    },
    {
      name: "slug",
      title: "Lien URL (slug)",
      type: "slug",
      options: {
        source: "name.fr",
        maxLength: 96,
      },
    },
    {
      name: "category",
      title: "Catégorie",
      type: "string",
      options: {
        list: [
          { title: "Planches & Cuisine", value: "cuisine" },
          { title: "Déco & Accessoires", value: "deco" },
          { title: "Sport Auto", value: "sport-auto" },
        ],
        layout: "radio",
      },
    },
    {
      name: "priceEur",
      title: "Prix (€)",
      type: "number",
    },
    {
      name: "stockQuantity",
      title: "Quantité en stock",
      description: "0 = Épuisé automatiquement sur le site. Décrémenté automatiquement après chaque vente Stripe.",
      type: "number",
      initialValue: 1,
    },
    {
      name: "wood",
      title: "Essence de bois & matériaux",
      type: "localizedString",
    },
    {
      name: "dimensions",
      title: "Dimensions (ex: 40 × 26 × 3 cm)",
      type: "string",
    },
    {
      name: "description",
      title: "Description",
      type: "localizedText",
    },
    {
      name: "mainImage",
      title: "Photo principale",
      type: "image",
      options: {
        hotspot: true,
      },
    },
  ],
  preview: {
    select: {
      title: "name.fr",
      subtitle: "category",
      media: "mainImage",
    },
  },
} as const;
