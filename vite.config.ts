import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    rollupOptions: {
      output: {
        manualChunks: { motion: ["gsap", "gsap/ScrollTrigger", "gsap/SplitText", "lenis"], react: ["react", "react-dom", "react-router-dom"] },
      },
    },
  },
});
