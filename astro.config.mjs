// @ts-check
import { defineConfig } from "astro/config";
import node from "@astrojs/node";

// https://astro.build/config
export default defineConfig({
  site: "https://cafe-carte.fans",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "viewport",
  },

  output: "server",

  experimental: {
    clientPrerender: false,
  },

  adapter: node({
    mode: "standalone",
  }),
});
