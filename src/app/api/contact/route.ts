import { emailEnabled, validate } from "@/lib/enquiry";
const visitors = new Map<string, number[]>();
function throttle(key: string) {
  const recent = Date.now() - 600000;
  for (const [k, v] of visitors) if (v[v.length - 1] < recent) visitors.delete(k);
  const hits = (visitors.get(key) || []).filter((t) => t > recent);
  if (hits.length >= 5 || visitors.size > 5000) return true;
  visitors.set(key, [...hits, Date.now()]);
  return false;
}
export async function POST(req: Request) {
  const error = (status: number) => Response.json({ ok: false }, { status });
  if (!req.headers.get("content-type")?.startsWith("application/json")) return error(415);
  if (Number(req.headers.get("content-length")) > 12000) return error(413);
  if (throttle(req.headers.get("x-real-ip") || req.headers.get("x-forwarded-for")?.split(",")[0] || "local"))
    return error(429);
  const raw = await req.text();
  if (raw.length > 12000) return error(413);
  let input;
  try {
    input = JSON.parse(raw);
  } catch {
    return error(400);
  }
  const e = validate(input);
  if (!e || input.website) return error(400);
  if (!emailEnabled()) return error(503);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + process.env.RESEND_API_KEY },
      signal: AbortSignal.timeout(9000),
      body: JSON.stringify({
        from: process.env.CONTACT_FROM,
        to: [process.env.CONTACT_TO],
        subject: "The Bloomessa session enquiry",
        reply_to: e.email,
        text: [e.name, e.email, e.phone, e.interest, "", e.message].join("\n"),
      }),
    });
    if (!result.ok || !(await result.json()).id) return error(502);
    return Response.json({ ok: true });
  } catch {
    return error(502);
  }
}
