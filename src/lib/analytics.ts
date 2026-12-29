export const gaId = process.env.NEXT_PUBLIC_GA_ID;
export const events = [
  "page_view",
  "hero_cta_click",
  "draw_card_start",
  "tarot_card_revealed",
  "tarot_card_downloaded",
  "offerings_view",
  "service_enquiry_click",
  "whatsapp_click",
  "instagram_click",
  "contact_form_success",
  "journal_article_view",
] as const;
let visitor: string | undefined;
export function enableAnalytics(consent: boolean) {
  if (!consent) visitor = undefined;
  else visitor ??= crypto.randomUUID();
}
export function track(event: (typeof events)[number]) {
  if (!gaId || !visitor) return;
  // Send only an event name, an ephemeral ID and a path. No link URLs or form data.
  void fetch("/api/events", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ event, visitor, path: location.pathname }),
    keepalive: true,
    referrerPolicy: "no-referrer",
  }).catch(() => {});
}
