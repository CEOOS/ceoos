/**
 * Copyright (c) 2026 TYNK SRL
 * SPDX-License-Identifier: Elastic-2.0
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const rootDir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@examples": path.resolve(rootDir, "../../examples"),
      "@themes": path.resolve(rootDir, "../../themes"),
    },
  },
  server: {
    fs: {
      allow: [path.resolve(rootDir, "../..")],
    },
  },
});
