import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const templateRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the complete NextSelf homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>NextSelf[^<]*Advisory[^<]*Coaching<\/title>/i);
  assert.match(html, /Your better version/);
  assert.match(html, /is your NextSelf/);
  assert.match(html, /Rituals (?:&amp;|&) rewires/);
  assert.match(html, /Human judgment/);
  assert.match(html, /in motion/);
  assert.match(html, /class="kinetic-canvas"/);
  assert.match(html, /\$199/);
  assert.match(html, /Most Popular/);
  assert.match(html, /On Roadmap · Q3 2026/);
  assert.match(html, /homepage_coaching_pricing/);
  assert.doesNotMatch(html, /codex-preview|Building your site|react-loading-skeleton/i);
});

test("keeps the kinetic experience resilient and accessible", async () => {
  const [components, css, page, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/components.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(components, /function KineticCanvas/);
  assert.match(components, /export function CinematicReel/);
  assert.match(components, /revealFallback/);
  assert.match(components, /classList\.remove\("reveal-pending"\)/);
  assert.match(components, /prefers-reduced-motion: reduce/);
  assert.match(css, /@keyframes decision-orbit/);
  assert.match(css, /\.reveal-pending/);
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)/);
  assert.match(page, /<CinematicReel \/>/);
  assert.match(page, /<PricingGrid plans=\{coachingPlans\}/);
  assert.doesNotMatch(page, /<FounderPanel/);
  assert.match(layout, /NextSelf/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
  await assert.rejects(access(new URL("public/_sites-preview", templateRoot)));
});

test("uses the supplied coaching pricing on every pricing surface", async () => {
  const [data, home, coaching, startup, earlyCareer] = await Promise.all([
    readFile(new URL("../app/site-data.ts", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/growth-transformation/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/startup-advisory/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/early-career/page.tsx", import.meta.url), "utf8"),
  ]);

  for (const page of [home, coaching, startup, earlyCareer]) {
    assert.match(page, /<PricingGrid plans=\{coachingPlans\}/);
  }
  assert.match(data, /name: "Discovery", price: "\$199"/);
  assert.match(data, /name: "Growth", label: "Most Popular", price: "\$349"/);
  assert.match(data, /name: "Transformation", status: "On Roadmap · Q3 2026"/);
  assert.doesNotMatch(data, /\$75|\$200|\$399|Starter block|Starter Pack|Extended block|Fixed-scope project/);
});
