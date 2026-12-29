"use client";
import { useState, type FormEvent } from "react";
import { interests, validate } from "@/lib/enquiry";
import { track } from "@/lib/analytics";
import { whatsapp } from "@/content/site";
import { ArrowUpRight } from "lucide-react";
import { Flower } from "./Garden";
import { Chat, Instagram } from "./ornaments";
export function Enquiry({ email, initial }: { email: boolean; initial?: string }) {
  const [state, setState] = useState(""),
    [busy, setBusy] = useState(false),
    [draft, setDraft] = useState("");
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const values = validate(data);
    if (!values || data.website) {
      setState("Please check your name, email address, phone number if provided, and message.");
      return;
    }
    const message =
      "Hi Kanchan, I’m " +
      values.name +
      ".\nSession interest — " +
      values.interest +
      "\n" +
      values.message +
      "\nEmail — " +
      values.email +
      (values.phone ? "\nWhatsApp — " + values.phone : "");
    if (!email) {
      setDraft(message);
      setState("Your draft is ready. Open WhatsApp to review it and press Send there.");
      return;
    }
    setBusy(true);
    setState("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (response.ok && (await response.json()).ok) {
        setState("sent");
        track("contact_form_success");
      } else {
        setDraft(message);
        setState(
          response.status === 429
            ? "Please wait a few minutes before trying again, or get in touch directly."
            : "We couldn’t send your enquiry. Please try again or contact Kanchan directly.",
        );
      }
    } catch {
      setDraft(message);
      setState("We couldn’t confirm delivery. Please try again or contact Kanchan directly.");
    } finally {
      setBusy(false);
    }
  }
  if (state === "sent")
    return (
      <div role="status" className="sent">
        <Flower />
        <h2>Thank you for writing.</h2>
        <p>Your enquiry has been sent. Kanchan will be in touch to discuss the details.</p>
      </div>
    );
  if (!email && !whatsapp()) return <Instagram>Send an enquiry on Instagram</Instagram>;
  return (
    <form
      onSubmit={submit}
      onChange={() => {
        setDraft("");
        setState("");
      }}
    >
      <h2>
        Write to <em>Kanchan.</em>
      </h2>
      <label>
        Full name
        <input required maxLength={90} autoComplete="name" name="name" />
      </label>
      <label>
        Email address
        <input type="email" required maxLength={254} autoComplete="email" name="email" />
      </label>
      <label>
        WhatsApp number (optional)
        <input type="tel" maxLength={22} autoComplete="tel" name="phone" />
      </label>
      <label>
        Interested offering
        <select name="interest" defaultValue={initial || interests.at(-1)}>
          {interests.map((title) => (
            <option key={title}>{title}</option>
          ))}
        </select>
      </label>
      <label>
        Message
        <textarea
          rows={3}
          required
          maxLength={1100}
          name="message"
          placeholder="What would you like to know?"
        />
      </label>
      <input hidden tabIndex={-1} name="website" autoComplete="off" aria-label="Leave empty" />
      <p>
        Keep your note general. Please leave out sensitive or medical details.{" "}
        {!email && "This form prepares a WhatsApp message. Nothing is sent automatically."}
      </p>
      <p role="status">{state}</p>
      {draft && whatsapp() ? (
        <Chat className="btn gold" message={draft}>
          Continue to WhatsApp
        </Chat>
      ) : (
        <button className="btn gold" disabled={busy}>
          {busy ? "Sending…" : email ? "Send Enquiry" : "Prepare WhatsApp Message"}
          <ArrowUpRight size={17} />
        </button>
      )}
    </form>
  );
}
