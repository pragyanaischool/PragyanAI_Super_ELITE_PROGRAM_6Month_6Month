import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Copy PragyanAI_Transperent.png and PDFs into frontend/public/ so they are emitted to dist/
  publicDir: "public",
  build: {
    outDir: "dist",
    emptyOutDir: true,
  },
});
