import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://chinese-food.com",
  trailingSlash: "never",
  integrations: [
    tailwind(),
    sitemap({
      entryLimit: 10000,
    }),
  ],
});
