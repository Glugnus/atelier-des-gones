export const localizedStringType = {
  name: "localizedString",
  title: "Texte bilingue (FR / EN)",
  type: "object",
  fields: [
    {
      name: "fr",
      title: "Français",
      type: "string",
    },
    {
      name: "en",
      title: "Anglais",
      type: "string",
    },
  ],
} as const;

export const localizedTextType = {
  name: "localizedText",
  title: "Paragraphe bilingue (FR / EN)",
  type: "object",
  fields: [
    {
      name: "fr",
      title: "Français",
      type: "text",
      rows: 4,
    },
    {
      name: "en",
      title: "Anglais",
      type: "text",
      rows: 4,
    },
  ],
} as const;
