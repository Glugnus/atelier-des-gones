import { defineConfig, type SchemaTypeDefinition } from "sanity";
import { structureTool } from "sanity/structure";
import { sanityEnv } from "./src/lib/sanity/env";
import { schemaTypes } from "./src/sanity/schema-types";

export default defineConfig({
  name: "atelier-des-gones",
  title: "L'Atelier des Gônes — Studio",
  basePath: "/studio",
  projectId: sanityEnv.projectId || "ck7k3ab3",
  dataset: sanityEnv.dataset || "production",
  plugins: [structureTool()],
  schema: {
    types: schemaTypes as unknown as SchemaTypeDefinition[],
  },
});
