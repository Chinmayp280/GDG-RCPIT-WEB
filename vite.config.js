import { cp } from "node:fs/promises";
import { resolve } from "node:path";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [
    {
      name: "copy-chapter-assets",
      apply: "build",
      async closeBundle() {
        await cp(resolve("assets"), resolve("dist/assets"), { recursive: true });
      },
    },
  ],
});
