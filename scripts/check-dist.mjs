import assert from "node:assert/strict";
import { readFileSync, readdirSync, lstatSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

function files(dir) {
  return readdirSync(dir, { recursive: true })
    .filter((name) => {
      const stat = lstatSync(join(dir, name));
      assert.ok(!stat.isSymbolicLink(), "Unexpected symlink " + name);
      if (!stat.isFile()) return false;
      assert.ok(stat.size > 0, "Empty file " + name);
      return true;
    })
    .map((name) => name.replaceAll("\\", "/"));
}
export function checkDist(root, base) {
  const built = new Set(files(root));
  const read = (name) => readFileSync(join(root, name), "utf8");
  for (const name of files("public")) {
    assert.ok(built.has(name), "Missing public file " + name);
    assert.ok(
      readFileSync(join("public", name)).equals(readFileSync(join(root, name))),
      "Stale public file " + name,
    );
  }
  for (const name of built)
    assert.doesNotMatch(name, /(^|\/)\.|\.(map|ts|tsx|pem|key)$/i);
  const html = read("index.html");
  const urls = [...html.matchAll(/(?:src|href)="([^"]+)"/g)].map((m) => m[1]);
  for (const ext of ["js", "css", "webp"])
    assert.ok(
      urls.some((url) => url.endsWith("." + ext)),
      ext,
    );
  for (const url of urls) {
    assert.ok(url.startsWith(base), url + " expected " + base);
    assert.ok(built.has(url.slice(base.length)), url);
  }
  for (const name of built) {
    if (!name.endsWith(".js") && !name.endsWith(".css")) continue;
    for (const [, url] of read(name).matchAll(
      /["'(]((?:\.\/|\/(?:[^"'()\s]+\/)*)(?:[\w.-]+\.(?:js|css|webp)))["')]/g,
    )) {
      const target = new URL(url, "https://example.org" + base + name).pathname;
      assert.ok(
        target.startsWith(base) && built.has(target.slice(base.length)),
        name + " → " + url,
      );
    }
  }
  console.log("靜態檔案檢查通過", base, built.size);
}
if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const path = (process.env.PAGES_BASE_PATH ?? "").replace(/^\/+|\/+$/g, "");
  checkDist("dist", path ? "/" + path + "/" : "/");
}
