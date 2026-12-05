import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const origin = "https://cosycases.com";
const read = (path) => readFileSync(join("out", path), "utf8");

// Inspect the quoted attributes emitted by Next.js, regardless of attribute order.
function tags(html, name) {
  return [...html.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map(([tag]) =>
    Object.fromEntries(
      [...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]),
    ),
  );
}

const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) =>
  url.trim(),
);
assert.ok(urls.includes(`${origin}/`), "Sitemap must include the homepage");
assert.equal(urls.length, new Set(urls).size, "Sitemap contains duplicate URLs");
assert.ok(
  read("robots.txt")
    .split(/\r?\n/)
    .some((line) => line.trim() === `Sitemap: ${origin}/sitemap.xml`),
  "robots.txt must advertise the sitemap",
);

for (const url of urls) {
  const { pathname } = new URL(url);
  assert.ok(
    url === `${origin}${pathname}` && pathname.endsWith("/"),
    `Invalid sitemap URL: ${url}`,
  );
  const html = read(join(pathname, "index.html"));
  const links = tags(html, "link");
  assert.deepEqual(
    links.filter(({ rel }) => rel === "canonical").map(({ href }) => href),
    [url],
    `${url} must have exactly one self-referencing canonical`,
  );
  assert.match(html, /<title\b[^>]*>[^<]+<\/title>/i, `${url} is missing a title`);
  assert.ok(
    !tags(html, "meta").some(
      ({ name, content }) =>
        /^(robots|googlebot)$/i.test(name) &&
        content?.split(",").some((rule) => /^(noindex|none)$/i.test(rule.trim())),
    ),
    `${url} is listed in the sitemap but opted out of indexing`,
  );

  if (pathname === "/") {
    const styles = links
      .filter(({ rel, href }) => rel === "stylesheet" && href?.startsWith("/_next/"))
      .map(({ href }) => read(href))
      .join("\n");
    assert.ok(
      styles.includes(".bg-surface-0") && !styles.includes("@theme"),
      "Homepage Tailwind styles were not compiled",
    );
  }
}

console.log(`Verified ${urls.length} sitemap pages and the compiled homepage styles.`);
