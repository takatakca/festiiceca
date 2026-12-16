import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";

function read(path: string) {
  return fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
}

test("below-the-fold gallery, map and install prompt are code-split", () => {
  const index = read("src/routes/index.tsx");
  const root = read("src/routes/__root.tsx");
  assert.match(index, /lazy\(\(\) =>/);
  assert.match(index, /LazyHavanaGallery/);
  assert.match(index, /LazyHavanaMap/);
  assert.match(root, /LazyInstallPrompt/);
});

test("hero is explicitly prioritized while below-fold media is low priority", () => {
  assert.match(read("src/routes/index.tsx"), /fetchPriority="high"/);
  assert.match(read("src/components/site/HavanaGallery.tsx"), /fetchPriority="low"/);
  assert.match(read("src/components/site/HavanaMap.tsx"), /fetchPriority="low"/);
});

test("map drag is throttled to animation frames", () => {
  const source = read("src/components/site/HavanaMap.tsx");
  assert.match(source, /requestAnimationFrame/);
  assert.match(source, /pendingOffset/);
  assert.doesNotMatch(source, /onPointerMove=\{\(e\) => \{[\s\S]{0,180}setOffset\(\{ x: d\.ox/);
});
