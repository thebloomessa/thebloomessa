import { meta, Crumbs } from "@/lib/seo";
import { Call, Chat, Instagram } from "@/components/ornaments";
import { Enquiry } from "@/components/Enquiry";
import { offerings } from "@/content/services";
import { emailEnabled } from "@/lib/enquiry";
export const metadata = meta(
  "/contact",
  "Book a Session with Kanchan",
  "Ask Kanchan about online readings, session options, current fees and availability. Contact The Bloomessa directly by phone, WhatsApp or Instagram.",
);
export default async function Contact({ searchParams }: { searchParams: Promise<{ offering?: string }> }) {
  const { offering } = await searchParams;
  const initial = offerings.find((s) => s.slug === offering)?.title;
  return (
    <div className="standalone contact">
      <div className="wrap">
        <Crumbs name="Contact" path="/contact" />
        <div className="split">
          <div>
            <div className="label">Contact</div>
            <h1>
              Book a <em>session.</em>
            </h1>
            <p>
              Tell me what you’re curious about. We can talk through the options, current fees and available
              times before you decide.
            </p>
            <div className="socials">
              <Chat />
              <Call />
              <Instagram />
            </div>
          </div>
          <Enquiry key={initial} email={emailEnabled()} initial={initial} />
        </div>
      </div>
    </div>
  );
}
