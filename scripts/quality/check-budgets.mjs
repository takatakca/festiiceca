import fs from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";

const root = path.resolve(".output/public/assets");
const limits = {
  jsGzip: 180 * 1024,
  cssGzip: 25 * 1024,
  mediaRaw: 400 * 1024,
};

if (!fs.existsSync(root)) {
  throw new Error("Build assets are missing; run npm run build:node before budgets.");
}

const files = fs.readdirSync(root).map((name) => {
  const full = path.join(root, name);
  const stat = fs.statSync(full);
  const raw = fs.readFileSync(full);
  return {
    name,
    bytes: stat.size,
    gzipBytes: gzipSync(raw).byteLength,
  };
});

const js = files.filter((file) => file.name.endsWith(".js"));
const css = files.filter((file) => file.name.endsWith(".css"));
const media = files.filter((file) => /\.(?:jpe?g|png|webp|avif)$/i.test(file.name));

const largest = (items, key) =>
  items.slice().sort((a, b) => b[key] - a[key])[0];

const largestJs = largest(js, "gzipBytes");
const largestCss = largest(css, "gzipBytes");
const largestMedia = largest(media, "bytes");

console.log("Largest JS gzip:", largestJs);
console.log("Largest CSS gzip:", largestCss);
console.log("Largest media raw:", largestMedia);

if (largestJs && largestJs.gzipBytes > limits.jsGzip) {
  throw new Error(`Largest JS gzip ${largestJs.gzipBytes} exceeds ${limits.jsGzip}`);
}
if (largestCss && largestCss.gzipBytes > limits.cssGzip) {
  throw new Error(`Largest CSS gzip ${largestCss.gzipBytes} exceeds ${limits.cssGzip}`);
}
if (largestMedia && largestMedia.bytes > limits.mediaRaw) {
  throw new Error(`Largest media ${largestMedia.bytes} exceeds ${limits.mediaRaw}`);
}
