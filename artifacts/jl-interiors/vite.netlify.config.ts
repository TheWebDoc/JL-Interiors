import path from "node:path";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, runnerImport, type Plugin } from "vite";

const SITE_URL = "https://jlinteriors.ca";

// Builds sitemap.xml from the same lists the site renders, so new blog posts,
// services and navigation pages are included on the next build.
function sitemap(): Plugin {
  return {
    name: "jl-sitemap",
    apply: "build",
    async generateBundle() {
      const load = async <T>(id: string) =>
        (await runnerImport<T>(id, {
          configFile: false,
          root: import.meta.dirname,
          resolve: { alias: { "@": path.resolve(import.meta.dirname, "src") } },
        })).module;
      const { NAV, SERVICES } = await load<typeof import("./src/lib/site")>("/src/lib/site.ts");
      const { BLOG_POSTS } = await load<typeof import("./src/lib/blog")>("/src/lib/blog.ts");
      const paths = [
        ...NAV.map((page) => page.href),
        ...SERVICES.map((service) => `/services/${service.slug}`),
        ...BLOG_POSTS.map((post) => `/blog/${post.slug}`),
      ];
      const urls = paths.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join("\n");
      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      });
    },
  };
}

// Standalone static export: no Replit routing variables, dev overlays,
// API server, database credentials, or server process are required on Netlify.
export default defineConfig({
  base: "/",
  root: import.meta.dirname,
  plugins: [react(), tailwindcss(), sitemap()],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "src"),
      "@assets": path.resolve(import.meta.dirname, "../../attached_assets"),
    },
    dedupe: ["react", "react-dom"],
  },
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/netlify"),
    emptyOutDir: true,
    sourcemap: false,
  },
});
