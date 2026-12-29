import { events, gaId } from "@/lib/analytics";
import { site, legal, navigation } from "@/content/site";
import { articles } from "@/content/articles";
const pages = new Set(
  [...legal, ...navigation].map(([, path]) => path).concat(articles.map((a) => "/journal/" + a.slug)),
);
export async function POST(req: Request) {
  const secret = process.env.GA_API_SECRET;
  const skip = () => new Response(null, { status: 204 });
  if (
    !gaId ||
    !secret ||
    req.headers.get("sec-fetch-site") !== "same-origin" ||
    Number(req.headers.get("content-length")) > 500
  )
    return skip();
  const data = await req.json().catch(() => null);
  if (
    !data ||
    !events.includes(data.event) ||
    !pages.has(data.path) ||
    !/^([a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12})$/.test(data.visitor)
  )
    return skip();
  const query = new URLSearchParams({ measurement_id: gaId, api_secret: secret });
  await fetch("https://www.google-analytics.com/mp/collect?" + query, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: data.visitor,
      events: [{ name: data.event, params: { page_location: site.url + data.path } }],
    }),
    signal: AbortSignal.timeout(3000),
  }).catch(() => {});
  return skip();
}
