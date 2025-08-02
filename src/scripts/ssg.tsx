// scripts/ssg.js
import fs from "fs";
import path from "path";
import { renderToString } from "react-dom/server";
import React from "react";
import { StaticRouter } from "react-router-dom/server.js";
import { AppRoutes } from "../routes.js";

// 定義要預產的頁面
const routesToPrerender = ["/", "/about"];

// 讀取 HTML 模板
const distDir = path.resolve("./dist");
const template = fs.readFileSync(path.join(distDir, "index.html"), "utf8");

routesToPrerender.forEach((url) => {
  const html = renderToString(
    <StaticRouter location={url}>
      <AppRoutes />
    </StaticRouter>
  );

  const finalHtml = template.replace(
    '<div id="root"></div>',
    `<div id="root">${html}</div>`
  );

  const filename = url === "/" ? "index.html" : `${url.slice(1)}.html`;
  fs.writeFileSync(path.join(distDir, filename), finalHtml);
  console.log(`✅ Pre-rendered: ${url} -> /dist/${filename}`);
});
