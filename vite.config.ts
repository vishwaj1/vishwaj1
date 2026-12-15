import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import fs from "fs";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";

export default defineConfig({

  base: '/', // served at the root of vishwanth.dev (Vercel)
  plugins: [
    react(),
    {
      // Unknown URLs get 404.html (a copy of the app, which shows its not-found page) with a real 404 status.
      // Known client routes are rewritten to index.html with a 200 in vercel.json.
      name: "spa-404-fallback",
      closeBundle() {
        const outDir = path.resolve(import.meta.dirname, "dist");
        const index = path.join(outDir, "index.html");
        const fallback = path.join(outDir, "404.html");
        if (fs.existsSync(index)) {
          fs.copyFileSync(index, fallback);
        }
      },
    },
    {
      // /hi gets its own link preview (iMessage, WhatsApp, LinkedIn): the business card's
      // QR lands there, and "pass it on" shares it. vercel.json rewrites /hi to hi.html.
      name: "hi-share-preview",
      closeBundle() {
        const outDir = path.resolve(import.meta.dirname, "dist");
        const index = path.join(outDir, "index.html");
        if (!fs.existsSync(index)) return;
        const title = "Vishwanth Reddy Jakka · AI Engineer";
        const description =
          "Tell me what slows your business down. I'll fix it. Free 15-min call: I'll show you 3 things you can automate.";
        const html = fs
          .readFileSync(index, "utf8")
          .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
          .replace(/(<meta name="description" content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${title}$2`)
          .replace(/(<meta property="og:description" content=")[^"]*(")/, `$1${description}$2`)
          .replace(/(<meta property="og:url" content=")[^"]*(")/, `$1https://vishwanth.dev/hi$2`);
        fs.writeFileSync(path.join(outDir, "hi.html"), html);
      },
    },
    {
      // /llms.txt: the home page's "agent" view, published for AI tools. One source: client/src/site/agent.md
      name: "llms-txt",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url && req.url.split("?")[0].endsWith("/llms.txt")) {
            res.setHeader("Content-Type", "text/plain; charset=utf-8");
            res.end(fs.readFileSync(path.resolve(import.meta.dirname, "client/src/site/agent.md"), "utf8"));
            return;
          }
          next();
        });
      },
      closeBundle() {
        const outDir = path.resolve(import.meta.dirname, "dist");
        if (fs.existsSync(outDir)) {
          fs.copyFileSync(path.resolve(import.meta.dirname, "client/src/site/agent.md"), path.join(outDir, "llms.txt"));
        }
      },
    },
    runtimeErrorOverlay(),
    ...(process.env.NODE_ENV !== "production" &&
      process.env.REPL_ID !== undefined
      ? [
        await import("@replit/vite-plugin-cartographer").then((m) =>
          m.cartographer(),
        ),
      ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "client", "index.html"),
      },
    },
    assetsDir: 'client/src/images',
    copyPublicDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },

});
