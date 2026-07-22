export function GET() {
  return new Response("User-agent: *\nAllow: /\nSitemap: https://nextselfcoach.com/sitemap.xml\n", { headers: { "content-type": "text/plain; charset=utf-8" } });
}
