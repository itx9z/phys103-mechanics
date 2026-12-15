// Inline the compiled assets so the study guide also works directly from disk.
import { readFileSync, writeFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
const read = (path) => readFileSync(join("dist", path), "utf8");
const data = (path, type) =>
  "data:" +
  type +
  ";base64," +
  readFileSync(join("dist", path)).toString("base64");
let doc = read("index.html");
const icon = data("mark.svg", "image/svg+xml");
const css = doc.match(/<link rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/);
const script = doc.match(
  /<script type="module"[^>]+src="([^"]+)"[^>]*><\/script>/,
);
const style = read(css[1]).replace(/url\(\.\/([^)]+)\)/g, (_, font) => {
  const ext = font.split(".").pop();
  return "url(" + data("assets/" + font, "font/" + ext) + ")";
});
const js = read(script[1])
  .replaceAll("./mark.svg", icon)
  .replace(/<\/script/gi, "<\\/script");
const licenses = readdirSync("dist/licenses")
  .map((f) => f + "\n" + read("licenses/" + f))
  .join("\n")
  .replaceAll("--", "–");
doc = doc
  .replace("./mark.svg", icon)
  .replace(css[0], () => "<style>" + style + "</style>")
  .replace(script[0], () => '<script type="module">' + js + "</script>");
writeFileSync("madar-offline.html", doc + "\n<!--\n" + licenses + "\n-->");
