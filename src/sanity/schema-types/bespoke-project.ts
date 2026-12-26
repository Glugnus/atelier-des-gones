export const bespokeProjectType = {
  name: "bespokeProject",
  title: "Réalisation Sur-mesure",
  type: "document",
  fields: [
    {
      name: "title",
      title: "Nom de la réalisation",
      type: "localizedString",
    },
    {
      name: "category",
      title: "Catégorie (ex: Table sur mesure, Verrière...)",
      type: "localizedString",
    },
    {
      name: "materials",
      title: "Matériaux utilisés",
      type: "localizedString",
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
      title: "title.fr",
      subtitle: "category.fr",
      media: "mainImage",
    },
  },
} as const;
