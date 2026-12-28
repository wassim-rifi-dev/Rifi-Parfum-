import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

export default defineConfig({
  base: "./", // le site fonctionne aussi dans un sous-dossier
  plugins: [tailwindcss()]
});
