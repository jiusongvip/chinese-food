import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
  site: "https://www.chinesefoodtrips.com",
  trailingSlash: "always",
  build: {
    inlineStylesheets: "always",
  },
  integrations: [
    tailwind(),
    sitemap({
      entryLimit: 10000,
    }),
  ],
});
