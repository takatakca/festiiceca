import assert from "node:assert/strict";

const base = process.env.QA_BASE_URL ?? "http://127.0.0.1:8081";

async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "manual" });
  return { response, text: await response.text() };
}

function count(text, pattern) {
  return [...text.matchAll(pattern)].length;
}

for (const route of ["/", "/billets"]) {
  const { response, text } = await get(route);
  assert.equal(response.status, 200, `${route} must return 200`);
  assert.equal(count(text, /<title(?:\s[^>]*)?>/gi), 1, `${route} needs one title`);
  assert.equal(count(text, /<meta[^>]+name=["']description["'][^>]*>/gi), 1, `${route} needs one description`);
  assert.equal(count(text, /<link[^>]+rel=["']canonical["'][^>]*>/gi), 1, `${route} needs one canonical`);
  assert.match(text, /property=["']og:url["']/i, `${route} needs og:url`);
  assert.match(text, /property=["']og:image["']/i, `${route} needs og:image`);
  assert.match(text, /name=["']twitter:image["']/i, `${route} needs twitter:image`);
}

const home = await get("/");
assert.match(home.text, /application\/ld\+json/i, "home needs JSON-LD");
assert.match(home.text, /FAQPage/, "home JSON-LD needs visible FAQ data");

const robots = await get("/robots.txt");
assert.equal(robots.response.status, 200);
assert.match(robots.text, /Sitemap:\s*https:\/\/festiice\.ca\/sitemap\.xml/i);

const sitemap = await get("/sitemap.xml");
assert.equal(sitemap.response.status, 200);
assert.match(sitemap.text, /<loc>https:\/\/festiice\.ca\/<\/loc>/);
assert.match(sitemap.text, /<loc>https:\/\/festiice\.ca\/billets<\/loc>/);
assert.doesNotMatch(sitemap.text, /personnel|operations|\/api\//i);
console.log("SEO smoke passed");
