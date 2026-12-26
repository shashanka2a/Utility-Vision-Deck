import { build } from "esbuild";
import fs from "node:fs";
import postcss from "postcss";
import tailwind from "tailwindcss";
const files = {};
function scan(dir) {
  for (const s of fs.readdirSync(dir, { withFileTypes: true })) {
    const path = dir + "/" + s.name;
    if (s.isDirectory()) scan(path);
    else if (/\.(png|jpg)$/.test(path))
      files[path.slice(7)] = encode(
        path,
        s.name.endsWith("jpg") ? "image/jpeg" : "image/png",
      );
  }
}
function encode(path, type) {
  return "data:" + type + ";base64," + fs.readFileSync(path).toString("base64");
}
scan("assets");
const css = (
  await postcss([
    tailwind({ content: ["./src/*.tsx"], corePlugins: { preflight: false } }),
  ]).process(fs.readFileSync("src/style.css", "utf8"), {
    from: "src/style.css",
  })
).css;
const font = encode(
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  "font/woff2",
);
const mapcss = fs
  .readFileSync("node_modules/leaflet/dist/leaflet.css", "utf8")
  .replace(/url\(images[^)]*\)/g, "none");
const js = (
  await build({
    entryPoints: ["src/main.tsx"],
    bundle: true,
    write: false,
    format: "iife",
    target: "es2021",
    minify: true,
    define: { "process.env.NODE_ENV": '"production"' },
  })
).outputFiles[0].text;
const notices = fs
  .readFileSync("THIRD-PARTY-NOTICES.txt", "utf8")
  .replace(/<\/script/gi, "<\\/script");
const favicon = encode("src/favicon.png", "image/png");
const html =
  '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><title>Utility Vision | SaaS platform vision</title><link rel="icon" type="image/png" href="' +
  favicon +
  '"><link rel="apple-touch-icon" href="' +
  favicon +
  '"><style>' +
  mapcss +
  "@font-face{font-family:Inter;src:url(" +
  font +
  ') format("woff2");font-weight:100 900;font-display:swap}' +
  css +
  '</style></head><body><div id="root"></div><script>window.media=' +
  JSON.stringify(files) +
  "</script><script>" +
  js.replace(/<\/script/gi, "<\\/script") +
  `</script><script type="text/plain" id="third-party-notices">${notices}</script></body></html>`;
fs.writeFileSync("Utility Vision.html", html);
fs.mkdirSync("public", { recursive: true });
fs.writeFileSync("public/index.html", html);
