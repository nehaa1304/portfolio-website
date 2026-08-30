import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";

// Ensure projectId is a string, providing a fallback for local testing if env is missing
const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "vj123456"; 
const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export default defineConfig({
  basePath: "/studio",
  projectId,
  dataset,
  title: "Jaswin Portfolio Studio",

  plugins: [structureTool()],

  schema: {
    types: schemaTypes,
  },
});
