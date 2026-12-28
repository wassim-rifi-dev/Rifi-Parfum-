import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { seo } from "./seo/plugin.js";

export default defineConfig({
  base: "./", // le site fonctionne aussi dans un sous-dossier
  plugins: [tailwindcss(), seo()]
});
