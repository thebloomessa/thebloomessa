import { meta } from "@/lib/seo";
import { Policy } from "@/components/Policy";
export const metadata = meta(
  "/privacy-policy",
  "Privacy Policy",
  "How The Bloomessa handles contact details, tarot draws, motion settings and optional analytics.",
);
export default function Privacy() {
  return (
    <Policy name="Privacy Policy" path="/privacy-policy">
      <h2>Your card</h2>
      <p>
        Your browser chooses a reflection from a local collection. You can download the card on your device.
        You don’t need to register or share a question.
      </p>
      <h2>Your enquiry</h2>
      <p>
        The form uses your name, email, optional WhatsApp number, session interest and message to prepare an
        enquiry. Please don’t include sensitive or medical information.
      </p>
      <p>
        When you choose WhatsApp, your draft is passed to WhatsApp in a link that may appear in your browsing
        history. You choose whether to send it. Instagram and WhatsApp apply their own privacy practices.
      </p>
      <p>
        Where email delivery is enabled, the website forwards your note through Resend to Kanchan for a reply.
        The form doesn’t keep a separate database of messages. Messages may remain with the email or messaging
        provider. Contact Kanchan to ask about access, correction or removal.
      </p>
      <h2>Site preferences</h2>
      <p>
        Your browser can remember motion and analytics choices locally. Where available, optional Google
        Analytics measures page visits and actions such as drawing a card, only after you agree. You can
        change this choice in the footer. The site does not include card details or form fields in these
        events.
      </p>
      <p>
        Hosting services may process technical information such as IP addresses to deliver the website. The
        email form briefly uses network addresses to limit repeated requests.
      </p>
    </Policy>
  );
}
