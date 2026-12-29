"use client";
import { useState } from "react";
import { Share2, Copy } from "lucide-react";
export function Share({ url, title }: { url: string; title: string }) {
  const [status, set] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      set("Link copied.");
    } catch {
      set(url);
    }
  }
  async function share() {
    if (!navigator.share) return copy();
    try {
      await navigator.share({ title, url });
    } catch (e) {
      if (!(e instanceof Error && e.name === "AbortError")) await copy();
    }
  }
  return (
    <div className="actions">
      <button className="inline-link" onClick={share}>
        <Share2 size={18} /> Share
      </button>
      <button className="inline-link" onClick={copy}>
        <Copy size={18} /> Copy link
      </button>
      <small role="status">{status}</small>
    </div>
  );
}
