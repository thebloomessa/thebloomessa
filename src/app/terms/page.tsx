import { meta } from "@/lib/seo";
import { Policy } from "@/components/Policy";
export const metadata = meta(
  "/terms",
  "Terms of Use",
  "How to use the journal and card draw, enquire about a session and agree on booking details.",
);
export default function Terms() {
  return (
    <Policy name="Terms of Use" path="/terms">
      <h2>Using this space</h2>
      <p>
        The journal and online card draw are for personal reflection. You’re welcome to save your own card and
        share it with the Bloomessa credit intact.
      </p>
      <h2>Arranging a session</h2>
      <p>
        Sending a message starts an enquiry. Kanchan confirms availability, format, fees and timing directly
        with you. Please ask about cancellations and rescheduling before agreeing to a booking. This website
        does not process payments.
      </p>
      <h2>Your choices</h2>
      <p>
        You decide what you want to discuss and whether to act on a reflection. Outcomes vary. You may pause
        or end a conversation at any time.
      </p>
    </Policy>
  );
}
