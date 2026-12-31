import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { reactRouter } from "@react-router/dev/vite";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, type Plugin } from "vite";

// Architect serves static files from this path, see @static in app.arc.
const STATIC_PATH = "/_static/";

/** Serve public files from the same path in development as in production. */
const staticPath = (): Plugin => ({
  name: "static-path",
  configureServer(server) {
    server.middlewares.use((req, _res, next) => {
      if (req.url?.startsWith(STATIC_PATH)) {
        req.url = req.url.slice(STATIC_PATH.length - 1);
      }
      next();
    });
  },
});

/**
 * Routes without browser code build to empty files, which Architect fails to
 * upload to S3 without failing the deploy. The browser still requests them.
 */
const noEmptyChunks = (): Plugin => ({
  name: "no-empty-chunks",
  generateBundle(_options, bundle) {
    for (const file of Object.values(bundle)) {
      if (file.type === "chunk" && !file.code.trim()) {
        file.code = "export {};\n";
      }
    }
  },
});

export default defineConfig(({ command, isSsrBuild }) => {
  if (command === "serve" && existsSync(".env")) process.loadEnvFile(".env");

  return {
    base: command === "build" ? STATIC_PATH : "/",
    build: {
      rollupOptions: isSsrBuild ? { input: "./server.ts" } : undefined,
    },
    plugins: [staticPath(), noEmptyChunks(), tailwindcss(), reactRouter()],
    resolve: {
      alias: { "~": fileURLToPath(new URL("./app", import.meta.url)) },
    },
    server: { port: 3333 },
  };
});
