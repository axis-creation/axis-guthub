import { defineConfig } from "vite";

export default defineConfig(({ command }) => ({
  base: "./",
  plugins: command === "build"
    ? [
        {
          name: "relative-classic-script",
          enforce: "post",
          transformIndexHtml: {
            order: "post",
            handler(html) {
              const script = html.match(
                /<script type="module" crossorigin src="([^"]+)"><\/script>/,
              );
              if (!script) {
                throw new Error("Could not find Vite's production entry script to make it file-compatible.");
              }
              return html.replace(script[0], `<script defer src="${script[1]}"></script>`);
            },
          },
        },
      ]
    : [],
  build: {
    modulePreload: { polyfill: false },
    rollupOptions: {
      output: { format: "iife" },
    },
  },
}));
