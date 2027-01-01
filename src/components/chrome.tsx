"use client";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { X } from "lucide-react";
import { motion, MotionConfig } from "framer-motion";
import { Brand, CTA, Chat, Instagram, Spark } from "./ornaments";
import { navigation } from "@/content/site";
import { track, gaId, enableAnalytics } from "@/lib/analytics";
const motionQuery = "(prefers-reduced-motion: reduce)";
function subscribe(change: () => void) {
  const media = matchMedia(motionQuery);
  media.addEventListener("change", change);
  return () => {
    media.removeEventListener("change", change);
  };
}
function getMotion() {
  return matchMedia(motionQuery).matches;
}
export function useQuiet() {
  return useSyncExternalStore(subscribe, getMotion, () => false);
}
export function Header() {
  const route = usePathname(),
    quiet = useQuiet();
  const mounted = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );
  const menu = useRef<HTMLDialogElement>(null),
    header = useRef<HTMLElement>(null);
  useEffect(() => {
    document.documentElement.dataset.quiet = String(quiet);
  }, [quiet]);
  useEffect(() => {
    menu.current?.close();
    const scroll = () => header.current?.classList.toggle("solid", scrollY > 35 || route !== "/");
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, [route]);
  function links(small = false) {
    return navigation.map(([name, url], i) => {
      const active = route === url || (mounted && url !== "/" && route.startsWith(url + "/"));
      const item = (
        <Link
          key={url}
          aria-current={active ? "page" : undefined}
          href={url}
          onClick={() => menu.current?.close()}
        >
          {active && <Spark />}
          {name}
        </Link>
      );
      return small ? (
        <motion.div
          key={url}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.06 * i }}
        >
          {item}
        </motion.div>
      ) : (
        item
      );
    });
  }
  return (
    <>
      <header className={"mast " + (route !== "/" ? "solid" : "")} ref={header}>
        <Brand />
        <nav aria-label="Main">{links()}</nav>
        <div className="mast-tools">
          <CTA className="btn" href="/contact">
            Book a Session
          </CTA>
          <button
            aria-label="Open menu"
            aria-haspopup="dialog"
            className="burger"
            onClick={() => menu.current?.showModal()}
          >
            <i />
            <i />
          </button>
        </div>
      </header>
      <dialog
        ref={menu}
        className="menu"
        aria-label="Site menu"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) menu.current?.close();
        }}
      >
        <div className="mast">
          <Brand />
          <button className="round" aria-label="Close menu" onClick={() => menu.current?.close()}>
            <X />
          </button>
        </div>
        <svg aria-hidden="true" className="constellation" viewBox="0 0 330 300">
          <path pathLength="1" d="M16 220 60 180 168 212 190 96 269 43 317 127 246 138 190 96" />
          {[
            [16, 220],
            [60, 180],
            [168, 212],
            [190, 96],
            [269, 43],
            [317, 127],
            [246, 138],
          ].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="3" />
          ))}
        </svg>
        <MotionConfig reducedMotion={quiet ? "always" : "never"}>
          <nav aria-label="Mobile">{links(true)}</nav>
        </MotionConfig>
        <div className="socials">
          <CTA href="/contact">Book a Session</CTA>
          <Chat className="inline-link" />
          <Instagram />
        </div>
      </dialog>
    </>
  );
}
export function Analytics({ enabled }: { enabled: boolean }) {
  const path = usePathname();
  const [consent, setConsent] = useState<string>();
  useEffect(() => {
    if (!enabled || !gaId) return;
    let choice: string | null = null;
    try {
      choice = localStorage.getItem("bloom-stats");
    } catch {}
    const frame = requestAnimationFrame(() => setConsent(choice || "ask"));
    const reset = () => setConsent("ask");
    window.addEventListener("bloom-settings", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("bloom-settings", reset);
    };
  }, [enabled]);
  useEffect(() => {
    enableAnalytics(enabled && consent === "yes");
    if (!enabled || !gaId || consent !== "yes") return;
    track("page_view");
    if (path.startsWith("/journal/")) track("journal_article_view");
    if (path === "/offerings") track("offerings_view");
    function click(e: MouseEvent) {
      const el = (e.target as Element).closest<HTMLElement>("[data-event],a");
      if (el?.dataset.event) track(el.dataset.event as Parameters<typeof track>[0]);
      if (el instanceof HTMLAnchorElement) {
        if (el.hostname === "wa.me") track("whatsapp_click");
        if (el.hostname === "www.instagram.com") track("instagram_click");
      }
    }
    document.addEventListener("click", click);
    return () => document.removeEventListener("click", click);
  }, [consent, path, enabled]);
  function choose(choice: string) {
    try {
      localStorage.setItem("bloom-stats", choice);
    } catch {}
    setConsent(choice);
    if (choice === "no") enableAnalytics(false);
  }
  return enabled && gaId ? (
    <>
      <button className="settings" onClick={() => window.dispatchEvent(new Event("bloom-settings"))}>
        Analytics preferences
      </button>
      {consent === "ask" && (
        <aside className="consent">
          Allow optional Google Analytics to measure visits and site interactions?{" "}
          <Link href="/privacy-policy">Privacy policy</Link>
          <div className="actions">
            <button className="btn" onClick={() => choose("no")}>
              Decline
            </button>
            <button className="btn" onClick={() => choose("yes")}>
              Allow
            </button>
          </div>
        </aside>
      )}
    </>
  ) : null;
}
// hello