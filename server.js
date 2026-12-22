"use strict";

/**
 * Local server: runs the whole site, the admin panel and the /api endpoints
 * on your own computer, with no extra installs.
 *
 *   node server.js
 *
 * Then open http://localhost:3000 (menu) and http://localhost:3000/admin.html
 * (admin, user "aforo" / password "admin").
 *
 * Without a .env file, data is kept in .local-data/db.json. With a .env that
 * has SUPABASE_URL and SUPABASE_SERVICE_KEY (and `npm install`), it uses
 * Supabase, same as on Vercel.
 */

const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

try {
  process.loadEnvFile(path.join(__dirname, ".env"));
} catch (error) {
  // No .env: local file storage.
}

const ROOT = __dirname;
const PORT = Number(process.env.PORT) || 3000;
const API = new Set(["menu", "login", "logout", "session", "change-password", "change-username"]);
const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".webp": "image/webp",
};
// Never serve these over HTTP.
const PRIVATE = [/^\/api\//, /^\/scripts\//, /^\/\.local-data\//, /^\/node_modules\//, /^\/\.env/, /^\/\.git/, /^\/server\.js$/, /^\/package/];

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
  let pathname = decodeURIComponent(url.pathname);

  const apiMatch = pathname.match(/^\/api\/([a-z-]+)\/?$/);
  if (apiMatch && API.has(apiMatch[1])) {
    try {
      await require(`./api/${apiMatch[1]}.js`)(req, res);
    } catch (error) {
      console.error(error);
      if (!res.headersSent) {
        res.statusCode = 500;
        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.end(JSON.stringify({ error: "Error del servidor" }));
      }
    }
    return;
  }

  if (pathname === "/") pathname = "/index.html";
  if (pathname === "/admin") pathname = "/admin.html";
  const file = path.normalize(path.join(ROOT, pathname));
  if (!file.startsWith(ROOT + path.sep) || PRIVATE.some((rule) => rule.test(pathname))) {
    res.statusCode = 404;
    return res.end("No encontrado");
  }

  fs.readFile(file, (error, content) => {
    if (error) {
      res.statusCode = 404;
      return res.end("No encontrado");
    }
    res.setHeader("Content-Type", TYPES[path.extname(file).toLowerCase()] || "application/octet-stream");
    res.setHeader("Cache-Control", "no-cache");
    res.end(content);
  });
});

server.listen(PORT, () => {
  const { store } = require("./api/_lib/store");
  console.log("");
  console.log(`  Carta:  http://localhost:${PORT}`);
  console.log(`  Panel:  http://localhost:${PORT}/admin.html`);
  if (store.kind === "file") console.log('          usuario "aforo", contraseña "admin" (datos en .local-data/db.json)');
  else console.log("          usando Supabase");
  console.log("");
  console.log("  Ctrl+C para detenerlo.");
  console.log("");
});
