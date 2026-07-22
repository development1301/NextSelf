const routes = ["", "/growth-transformation", "/startup-advisory", "/early-career", "/method", "/about", "/results", "/book", "/contact", "/privacy", "/terms", "/coaching-disclaimer"];
export function GET() {
  const urls = routes.map((route) => `<url><loc>https://nextselfcoach.com${route}</loc><lastmod>2026-07-21</lastmod><changefreq>${route === "" ? "weekly" : "monthly"}</changefreq><priority>${route === "" ? "1.0" : route === "/book" ? "0.9" : "0.7"}</priority></url>`).join("");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`, { headers: { "content-type": "application/xml; charset=utf-8" } });
}
