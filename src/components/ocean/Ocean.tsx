"use client";
import { Portal } from "../portal/Portal";
import dynamic from "next/dynamic";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GalleryVerticalEnd } from "lucide-react";
import { cards, type Card } from "@/content/cards";
import { track } from "@/lib/analytics";
import { useQuiet } from "../chrome";
import { CTA, Ornament, Spark } from "../ornaments";
import { placement, smooth, type SeaState } from "./geometry";
import { Reading } from "./Reading";
const Sea = dynamic(() => import("./Sea"), { ssr: false });
function canEnhance() {
  const nav = navigator as Navigator & { connection?: { saveData: boolean }; deviceMemory?: number };
  if (
    nav.connection?.saveData ||
    (nav.deviceMemory && nav.deviceMemory <= 2) ||
    navigator.hardwareConcurrency <= 2
  )
    return false;
  try {
    const gl = document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true });
    if (!gl) return false;
    gl.getExtension("WEBGL_lose_context")?.loseContext();
    return true;
  } catch {
    return false;
  }
}
function randomIndex(previous: number) {
  return (previous + 1 + Math.floor(Math.random() * (cards.length - (previous < 0 ? 0 : 1)))) % cards.length;
}
export function Ocean() {
  const section = useRef<HTMLElement>(null),
    stage = useRef<HTMLDivElement>(null),
    intro = useRef<HTMLDivElement>(null),
    deck = useRef<HTMLDivElement>(null);
  const state = useRef<SeaState>({
    progress: 0,
    birth: -1,
    aperture: 0,
    hover: -1,
    selected: -1,
    mouseX: 0,
    mouseY: 0,
    tapX: 0,
    tapY: 0,
    tapTime: -1e4,
  });
  const [enhance, setEnhance] = useState(""),
    [active, setActive] = useState(true),
    [ready, setReady] = useState(false);
  const [reading, setReading] = useState<{ card: Card; from: DOMRect } | null>(null);
  const quiet = useQuiet();
  const last = useRef(-1);
  const focusTimer = useRef<number>(0);
  const returnTo = useRef<{ button: HTMLButtonElement; top: number } | null>(null);
  const onReady = useCallback((value: boolean) => {
    setReady(value);
    if (!value) {
      setEnhance("");
      window.dispatchEvent(new Event("bloomessa-dismiss"));
    }
  }, []);
  useEffect(() => {
    if (quiet) return;
    let intersect = true;
    const visibility = () => setActive(intersect && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersect = entry.isIntersecting;
      visibility();
    });
    observer.observe(section.current!);
    document.addEventListener("visibilitychange", visibility);
    const mobile = matchMedia("(max-width: 760px) and (max-aspect-ratio: 2/3)");
    const url = () => {
      setReady(false);
      setEnhance(mobile.matches ? "/art/mobile.webp" : "/art/ocean.webp");
    };
    const timer = window.setTimeout(
      () => {
        if (canEnhance()) {
          url();
          mobile.addEventListener("change", url);
        }
      },
      document.documentElement.dataset.arrival ? 0 : 850,
    );
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      mobile.removeEventListener("change", url);
    };
  }, [quiet]);
  useLayoutEffect(() => {
    const root = section.current!,
      sea = stage.current!,
      copy = intro.current!,
      spread = deck.current!;
    const buttons = spread.querySelectorAll("button");
    const s = state.current;
    s.progress = quiet
      ? 1
      : Math.min(1, Math.max(0, -root.getBoundingClientRect().top / (root.offsetHeight - sea.offsetHeight)));
    let width = 0,
      height = 0;
    const render = (p: number) => {
      s.progress = p;
      const fade = quiet ? 0 : smooth(0, 0.26, p),
        invitation = smooth(0.56, 0.85, p);
      copy.style.opacity = String(1 - fade);
      copy.style.transform = "translateY(" + -fade * 76 + "px)";
      copy.inert = !quiet && p > 0.2;
      spread.inert = p < 0.78;
      spread.style.setProperty("--show", String(invitation));
      sea.style.setProperty("--rise", String(p));
      buttons.forEach((el, i) => {
        const pos = placement(i, width, height, p);
        el.style.width = pos.w + "px";
        el.style.transform =
          "translate3d(" +
          (pos.x - pos.w / 2) +
          "px," +
          (pos.y - pos.h / 2) +
          "px,0) rotate(" +
          pos.angle +
          "deg)";
        el.style.opacity = String(pos.opacity);
        el.style.setProperty("--sub", String(1 - pos.rise));
      });
    };
    function resize() {
      width = sea.clientWidth;
      height = quiet ? spread.clientHeight : sea.clientHeight;
      render(s.progress);
    }
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(quiet ? spread : sea);
    let anim: gsap.Context | undefined;
    if (quiet) {
      render(1);
      copy.inert = false;
      copy.style.removeProperty("transform");
      copy.style.opacity = "1";
    } else {
      gsap.registerPlugin(ScrollTrigger);
      anim = gsap.context(() => {
        if (!document.documentElement.dataset.arrival)
          gsap.from(".intro-copy > :not(h1),.intro-copy h1 span", {
            y: 18,
            opacity: 0,
            stagger: 0.105,
            duration: 0.94,
            ease: "power2.out",
            clearProps: "transform,opacity",
          });
        const timeline = { p: 0 };
        gsap.to(timeline, {
          p: 1,
          ease: "none",
          onUpdate: () => render(timeline.p),
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: () => "+=" + (root.offsetHeight - sea.offsetHeight),
            scrub: 0.24,
            invalidateOnRefresh: true,
          },
        });
      }, root);
    }
    return () => {
      clearTimeout(focusTimer.current);
      observer.disconnect();
      anim?.revert();
    };
  }, [quiet]);
  function draw() {
    track("hero_cta_click");
    track("draw_card_start");
    const el = section.current!,
      target = el.getBoundingClientRect().bottom + scrollY - deck.current!.offsetHeight;
    window.scrollTo({ top: target, behavior: quiet ? "instant" : "smooth" });
    const focus = () => {
      if (deck.current && !deck.current.inert && Math.abs(scrollY - target) < 50)
        deck.current.querySelectorAll("button")[1]?.focus({ preventScroll: true });
    };
    clearTimeout(focusTimer.current);
    if (quiet) focus();
    else focusTimer.current = window.setTimeout(focus, 1180);
  }
  function choose(i: number, button: HTMLButtonElement) {
    if (reading) return;
    clearTimeout(focusTimer.current);
    const next = randomIndex(last.current);
    returnTo.current = { button, top: window.scrollY };
    last.current = next;
    state.current.selected = i;
    setReading({ card: cards[next], from: button.getBoundingClientRect() });
  }
  function close() {
    state.current.selected = -1;
    state.current.hover = -1;
    setReading(null);
    requestAnimationFrame(() => {
      const target = returnTo.current;
      if (!target?.button.isConnected) return;
      window.scrollTo({ top: target.top, behavior: "instant" });
      target.button.focus({ preventScroll: true });
    });
  }
  return (
    <section
      ref={section}
      className={"journey" + (quiet ? " still" : "")}
      aria-label="A moonlit tarot reading"
    >
      <div
        ref={stage}
        className={"stage" + (ready && !quiet ? " enhanced" : "") + (reading ? " chosen" : "")}
        onPointerMove={(e) => {
          const s = state.current;
          s.mouseX = e.clientX / window.innerWidth - 0.5;
          s.mouseY = 0.5 - e.clientY / window.innerHeight;
        }}
        onPointerDown={(e) => {
          const s = state.current,
            rect = e.currentTarget.getBoundingClientRect();
          s.tapX = (e.clientX - rect.left) / rect.width;
          s.tapY = 1 - (e.clientY - rect.top) / rect.height;
          s.tapTime = performance.now();
        }}
      >
        <div className="vista">
          <picture className="poster">
            <source media="(max-width: 760px) and (max-aspect-ratio: 2/3)" srcSet="/art/mobile.webp" />
            {/* Native picture selects a different mobile composition before hydration. */}

            <img alt="" width="1672" height="941" src="/art/ocean.webp" fetchPriority="high" />
          </picture>
          {enhance && !quiet && (
            <div className="water" aria-hidden>
              <Sea key={enhance} state={state} poster={enhance} active={active} onReady={onReady} />
            </div>
          )}
          <div className="stardust" aria-hidden>
            {Array.from({ length: 38 }, (_, i) => (
              <i
                key={i}
                style={{
                  left: ((i * 47) % 98) + "%",
                  top: ((i * 31) % 49) + "%",
                  animationDelay: -i * 0.47 + "s",
                }}
              />
            ))}
          </div>
        </div>
        <Portal sea={state} />
        <div ref={intro} className="intro">
          <div className="intro-copy">
            <div className="label">
              <Ornament />
              The Bloomessa · By Kanchan
            </div>
            <h1>
              <span>Come home</span>{" "}
              <span>
                to <em>yourself.</em>
              </span>
            </h1>
            <p className="soul">
              For the ones who feel deeply, love deeply,
              <br className="wide" /> and carry entire oceans within them.
            </p>
            <p className="purpose">Tarot readings and intuitive guidance with Kanchan.</p>
            <div className="actions">
              <span data-event="hero_cta_click">
                <CTA href="/offerings">Explore Offerings</CTA>
              </span>
              <button onClick={draw} className="btn">
                <GalleryVerticalEnd aria-hidden size={17} />
                Draw a Card
              </button>
            </div>
          </div>
          <button className="beneath" onClick={draw}>
            There is more beneath the surface.
            <Spark />
          </button>
        </div>
        <div className="deck" ref={deck} role="group" aria-label="Choose a card for a reflection">
          <div className="invite">
            <Ornament />
            <h2>
              A little moment <em>for yourself.</em>
            </h2>
            <p>Choose the card you feel drawn towards.</p>
          </div>
          {["left", "centre", "right"].map((label, i) => (
            <button
              key={label}
              type="button"
              className="pick"
              aria-label={"Draw the " + label + " card"}
              aria-haspopup="dialog"
              onPointerEnter={() => (state.current.hover = i)}
              onPointerLeave={() => (state.current.hover = -1)}
              onFocus={() => (state.current.hover = i)}
              onBlur={() => (state.current.hover = -1)}
              onClick={(e) => choose(i, e.currentTarget)}
            >
              <span className="paper" />
              <span className="bubbles" aria-hidden>
                <i />
                <i />
                <i />
                <i />
              </span>
            </button>
          ))}
          <p className="whisper">
            <Spark /> A gentle reflection, just for today.
          </p>
        </div>
      </div>
      {reading && <Reading {...reading} quiet={quiet} close={close} />}
    </section>
  );
}
