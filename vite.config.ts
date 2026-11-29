import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import fs from "node:fs";
import path from "path";
import { localBusinessJsonLd, pages, renderHead } from "./src/lib/seo";

const START = "<!--seo-start-->";
const END = "<!--seo-end-->";

// Writes one HTML file per page (e.g. dist/quote.html) with that page's title,
// canonical and social tags, so crawlers that don't run JavaScript see them.
function pageHeads(): Plugin {
  let outDir = "dist";
  return {
    name: "page-heads",
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    transformIndexHtml(html) {
      const jsonLd = `<script type="application/ld+json">${JSON.stringify(localBusinessJsonLd)}</script>`;
      return html.replace("<!--seo-->", `${START}\n    ${renderHead("/")}\n    ${END}\n    ${jsonLd}`);
    },
    writeBundle() {
      const index = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
      const [before, rest] = index.split(START);
      const after = rest.split(END)[1];
      for (const route of Object.keys(pages)) {
        if (route === "/") continue;
        const file = path.join(outDir, `${route}.html`);
        fs.mkdirSync(path.dirname(file), { recursive: true });
        fs.writeFileSync(file, `${before}${START}\n    ${renderHead(route)}\n    ${END}${after}`);
      }
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(() => ({
  server: {
    host: "0.0.0.0",
    port: 3000,
  },
  plugins: [react(), pageHeads()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
