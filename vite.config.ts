import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

/** Client-side routes that should also exist as real pages on static hosting. */
const STATIC_ROUTES = ["clients"];

/**
 * GitHub Pages has no server-side routing. Two copies of index.html fix that:
 *  - `<route>.html` and `<route>/index.html` for known routes, so /clients is
 *    a real page (HTTP 200, indexable) rather than an error;
 *  - `404.html` for everything else, so unknown URLs still boot the app and
 *    React Router shows the custom 404 page.
 */
function staticHostingFallbacks(): Plugin {
  return {
    name: "engineerit:static-hosting-fallbacks",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      const index = bundle["index.html"];
      if (!index || index.type !== "asset") return;
      for (const route of STATIC_ROUTES) {
        // /clients is served from clients.html, /clients/ from clients/index.html
        this.emitFile({ type: "asset", fileName: `${route}.html`, source: index.source });
        this.emitFile({ type: "asset", fileName: `${route}/index.html`, source: index.source });
      }
      this.emitFile({ type: "asset", fileName: "404.html", source: index.source });
    },
  };
}

export default defineConfig({
  plugins: [react(), staticHostingFallbacks()],
});
