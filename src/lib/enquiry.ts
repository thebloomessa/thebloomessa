import { offerings } from "@/content/services";
export const interests = [...offerings.map((s) => s.title), "I’m not sure yet"];
export type Enquiry = { name: string; email: string; phone: string; interest: string; message: string };
export function validate(body: unknown): Enquiry | null {
  if (!body || typeof body !== "object") return null;
  const field = (key: string) => {
    const val = (body as Record<string, unknown>)[key];
    return typeof val === "string" ? val.trim() : "";
  };
  const name = field("name"),
    email = field("email"),
    phone = field("phone"),
    interest = field("interest"),
    message = field("message");
  if (
    !name ||
    name.length > 90 ||
    /[\r\n]/.test(name) ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    /[<>,;\r\n]/.test(email) ||
    (phone && (!/^\+?[\d ()-]{7,22}$/.test(phone) || phone.replace(/\D/g, "").length < 7)) ||
    !interests.includes(interest) ||
    !message ||
    message.length > 1100
  )
    return null;
  return { name, email, phone, interest, message };
}
export function emailEnabled() {
  return Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO && process.env.CONTACT_FROM);
}
