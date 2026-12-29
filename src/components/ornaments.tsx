import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { site, whatsapp } from "@/content/site";
export function Brand() {
  return (
    <Link className="brand" href="/" aria-label="The Bloomessa home">
      <Image width="52" height="54" alt="" src="/mark.svg" />
      <span>The Bloomessa</span>
    </Link>
  );
}
export function Spark() {
  return (
    <svg aria-hidden="true" className="spark" width="22" height="26" viewBox="0 0 22 26" fill="currentColor">
      <path d="M11 0Q12 12 22 13Q12 14 11 26Q10 14 0 13Q10 12 11 0" />
    </svg>
  );
}
export function Ornament() {
  return (
    <span className="ornament" aria-hidden="true">
      <Spark />
    </span>
  );
}
export function ChatIcon() {
  return (
    <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
      <path
        fillRule="evenodd"
        d="M12 1a11 11 0 1 1-5.2 20.7L.7 23.3l1.65-6A11 11 0 0 1 12 1Zm0 2a9 9 0 0 0-7.5 14l-.95 3.55 3.6-.94A9 9 0 1 0 12 3Z"
      />
      <path d="M8 6.8c.5 0 .8 0 1 .5l1 2.3c.2.5-.8 1.2-1 1.6-.2.3 1.4 2.7 3.9 3.6.5.2 1.1-1.3 1.6-1.5.3-.1 2.9 1.1 3 1.4.4 1.8-1.8 3.4-3.7 2.8-3.8-1.1-7.5-5-7.5-8 0-1.5.8-2.7 1.7-2.7Z" />
    </svg>
  );
}
export function Chat({
  children = "Chat on WhatsApp",
  className = "btn",
  service,
  message,
}: {
  children?: React.ReactNode;
  className?: string;
  service?: string;
  message?: string;
}) {
  const url = whatsapp(
    message ||
      (service
        ? "Hi Kanchan, I am interested in " +
          service +
          ". Could you please share the available timings and session details?"
        : undefined),
  );
  if (!url) return service ? <Instagram className={className}>Enquire on Instagram</Instagram> : null;
  return (
    <a
      data-event={service ? "service_enquiry_click" : undefined}
      className={className}
      aria-label={className === "float" ? "Chat with Kanchan on WhatsApp" : undefined}
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      <ChatIcon />
      {children}
    </a>
  );
}
export function Instagram({
  children = "Find me on Instagram",
  className = "inline-link",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <a className={className} href={site.instagram} target="_blank" rel="noopener noreferrer">
      <svg
        aria-hidden="true"
        width="19"
        height="19"
        viewBox="0 0 24 24"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.7"
      >
        <rect x="2" y="2" width="20" height="20" rx="6" />
        <circle cx="12" cy="12" r="4.6" />
        <circle cx="18" cy="6" r=".6" />
      </svg>
      {children}
    </a>
  );
}
export function Call() {
  return (
    <a className="inline-link" href={"tel:" + site.phone}>
      <Phone size={17} />
      {site.displayPhone}
    </a>
  );
}
export function CTA({
  href,
  children,
  className = "btn gold",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={className}>
      {children}
      <ArrowUpRight aria-hidden size={18} strokeWidth={1.5} />
    </Link>
  );
}
