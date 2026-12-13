import { createServer, defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import { componentTagger } from "lovable-tagger";
import mdx from "@mdx-js/rollup";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import remarkGfm from "remark-gfm";

/**
 * `virtual:writing-index`: every article's frontmatter, read at build/dev time,
 * so listing pages never bundle article bodies (those stay lazy).
 * Frontmatter values are JSON-compatible (quoted strings, arrays, numbers).
 */
const writingIndex = (): Plugin => {
  const id = "virtual:writing-index";
  const dir = path.resolve(__dirname, "src/content/writing");
  return {
    name: "writing-index",
    resolveId: (source: string) => (source === id ? "\0" + id : null),
    load(resolved: string) {
      if (resolved !== "\0" + id) return null;
      const items = fs
        .readdirSync(dir)
        .filter((f) => f.endsWith(".mdx"))
        .map((f) => {
          const src = fs.readFileSync(path.join(dir, f), "utf8");
          this.addWatchFile(path.join(dir, f));
          const fm = src.slice(4, src.indexOf("\n---", 4));
          const meta: Record<string, unknown> = { slug: f.replace(/\.mdx$/, "") };
          for (const line of fm.split("\n")) {
            const m = line.match(/^([A-Za-z]+):\s*(.*)$/);
            if (!m) continue;
            try {
              meta[m[1]] = JSON.parse(m[2]);
            } catch {
              meta[m[1]] = m[2];
            }
          }
          return meta;
        });
      return `export default ${JSON.stringify(items)};`;
    },
  };
};

/**
 * One HTML file per public route (about.html, work/wika-ph.html, ...) plus 404.html, from the built index.html and
 * src/lib/page-text.ts. vercel.json serves them without the extension (cleanUrls), so a real page returns 200 with
 * its own title and canonical, and an unknown address returns a real 404.
 */
const routeHtml = (): Plugin => {
  let outDir = "dist";
  return {
    name: "route-html",
    apply: "build",
    configResolved: (c) => {
      outDir = path.resolve(c.root, c.build.outDir);
    },
    closeBundle: {
      sequential: true,
      async handler() {
        const vite = await createServer({ server: { middlewareMode: true, hmr: false, watch: null }, appType: "custom", optimizeDeps: { noDiscovery: true }, logLevel: "error" });
        try {
          const { allPages } = await vite.ssrLoadModule("/src/lib/page-text.ts");
          const html = await vite.ssrLoadModule("/src/lib/route-html.ts");
          const template = fs.readFileSync(path.join(outDir, "index.html"), "utf8");
          const pages = allPages();
          // The sitemap (scripts/generate-sitemap.mjs) must list exactly the pages that exist.
          const listed = [...fs.readFileSync(path.join(outDir, "sitemap.xml"), "utf8").matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]).sort();
          const built = pages.map((p: { path: string }) => p.path).sort();
          if (listed.join() !== built.join()) throw new Error(`route-html: sitemap and pages differ\n${listed}\n${built}`);
          for (const p of pages) {
            const file = path.join(outDir, p.path === "/" ? "index.html" : `${p.path.slice(1)}.html`);
            fs.mkdirSync(path.dirname(file), { recursive: true });
            fs.writeFileSync(file, html.routeHtml(template, p));
          }
          fs.writeFileSync(path.join(outDir, "404.html"), html.notFoundHtml(template));
          console.log(`route-html: ${pages.length} pages + 404`);
        } finally {
          await vite.close();
        }
      },
    },
  };
};

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    // Articles in src/content/writing/*.mdx; frontmatter is exported as `frontmatter`
    { enforce: "pre" as const, ...mdx({ remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter, remarkGfm], providerImportSource: "@mdx-js/react" }) },
    writingIndex(),
    routeHtml(),
    react(),
    mode === "development" && componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
