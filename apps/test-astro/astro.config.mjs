import { defineConfig } from "astro/config";
import strato from "@strato-css/vite";
import presetBase from "@strato-css/preset-base";

export default defineConfig({
  integrations: [],
  vite: {
    plugins: [
      strato({
        presets: [presetBase()],
        include: ["src/**/*.{astro,html,js,ts,jsx,tsx,vue,svelte}"],
      }),
    ],
  },
});
