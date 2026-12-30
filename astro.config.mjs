// @ts-check
import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  site: "https://dakshagrawalx.com",
  // The tier list used to be its own page; it now lives on the home page.
  redirects: {
    "/tech-stack": "/#tech-stack",
  },
});
