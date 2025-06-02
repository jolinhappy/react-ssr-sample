import express from "express";
import { readFileSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { renderToString } from "react-dom/server";
import React from "react";
import { StaticRouter } from "react-router-dom/server.js";
import { AppRoutes } from "./routes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const distPath = path.resolve(__dirname, "../dist");
const PORT = 3000;

app.get("*", (req, res, next) => {
  const accept = req.headers.accept || "";
  if (!accept.includes("text/html")) {
    return next();
  }
  const html = readFileSync(path.join(distPath, "index.html"), "utf8");
  const reactHtml = renderToString(
    <StaticRouter location={req.url}>
      <AppRoutes />
    </StaticRouter>
  );

  const finalHtml = html.replace(
    `<div id="root"></div>`,
    `<div id="root">${reactHtml}</div>`
  );
  res.send(finalHtml);
});

app.use(express.static(distPath));

app.listen(PORT, () => {
  console.log("✅ Server running at http://localhost:3000");
});
