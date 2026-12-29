"use client";
import { useLayoutEffect, useRef, useState, type RefObject } from "react";
import gsap from "gsap";
import { ArrowRight } from "lucide-react";
import type { SeaState } from "../ocean/geometry";
import { Crystal, Sapphire, Seal, Specks } from "./Artwork";

import { direct } from "./direct";
import { Ornament } from "../ornaments";
import "./portal.css";

const dismiss = () => window.dispatchEvent(new Event("bloomessa-dismiss"));
export function Portal({ sea }: { sea: RefObject<SeaState> }) {
  const ref = useRef<HTMLDivElement>(null);
  const [scene, setScene] = useState("");
  const playing = Boolean(scene);
  useLayoutEffect(() => {
    const root = document.documentElement;
    if (!root.dataset.arrival) return;
    const play = requestAnimationFrame(() => {
      if (root.dataset.arrival) {
        const poster = ref.current?.parentElement?.querySelector<HTMLImageElement>(".poster img");
        setScene(poster?.currentSrc || "/art/ocean.webp");
      }
    });
    const done = () => setScene("");
    window.addEventListener("bloomessa-enter", done);
    return () => {
      cancelAnimationFrame(play);
      window.removeEventListener("bloomessa-enter", done);
    };
  }, []);
  useLayoutEffect(() => {
    const film = ref.current;
    if (!playing || !film || !document.documentElement.dataset.arrival) return;
    const skip = film.querySelector<HTMLButtonElement>(".skip-film")!;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const world = sea.current;
    const release: HTMLElement[] = [];
    for (const node of document.querySelectorAll<HTMLElement>(
      ".mast,.float,.skip,.intro,.deck,main> :not(.journey),footer",
    )) {
      if (!node.inert) {
        node.inert = true;
        release.push(node);
      }
    }
    const ctx = gsap.context(() => {});
    try {
      document.documentElement.dataset.arrival = "playing";
      const wasKeyboard = document.activeElement === skip;
      skip.focus({ preventScroll: true });
      if (!wasKeyboard) skip.classList.add("initial-focus");
      ctx.add(() => direct(film, world, dismiss));
    } catch {
      dismiss();
    }
    function tab(e: KeyboardEvent) {
      if (e.key === "Tab") {
        e.preventDefault();
        skip.classList.remove("initial-focus");
        skip.focus();
      }
    }
    const resize = () => {
      if (innerWidth !== width) dismiss();
    };
    const width = innerWidth;
    window.addEventListener("keydown", tab);
    mq.addEventListener("change", dismiss);
    window.addEventListener("resize", resize);
    return () => {
      ctx.revert();
      world.birth = -1;
      world.aperture = 0;
      window.removeEventListener("keydown", tab);
      mq.removeEventListener("change", dismiss);
      window.removeEventListener("resize", resize);
      release.forEach((node) => (node.inert = false));
      if (document.activeElement === skip) {
        const main = document.querySelector("main");
        main?.focus({ preventScroll: true });
      }
      if (document.documentElement.dataset.arrival) dismiss();
    };
  }, [playing, sea]);
  return (
    <div className="origin" ref={ref}>
      {playing && (
        <div className="film-art" aria-hidden="true">
          <Specks />
          <div className="descent">
            <Crystal scene={scene} />
          </div>
          <div className="pool">
            <b />
            <b />
            <b />
            <svg viewBox="-100 -80 200 100" preserveAspectRatio="none">
              <path
                d="M-88 1 Q-60 -5 -68 -34 Q-47 -10 -39 -48 Q-31 -8 -14 -15 Q0 -74 14 -15 Q31 -8 39 -48 Q47 -10 68 -34 Q60 -5 88 1 Q0 18 -88 1Z"
                fill="url(#spray)"
                stroke="#a3d8fd"
              />
              <defs>
                <linearGradient id="spray" x2="0" y2="1">
                  <stop stopColor="#ddf4ff" />
                  <stop offset=".69" stopColor="#589ed3" stopOpacity=".27" />
                  <stop offset="1" stopColor="#b5d9ff" />
                </linearGradient>
              </defs>
            </svg>
            {Array.from({ length: 17 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="archive">
            <div className="reflection" />
            <div className="relic">
              <div className="binding">
                <div className="gilt" />
              </div>
              <div className="dial">
                <Seal />
                <Sapphire />
              </div>
              <div className="foil" />
            </div>
            <div className="signature-line">
              <div>The Bloomessa</div>
              <Ornament />
              <em>An ocean within you.</em>
            </div>
          </div>
          <div className="gateway">
            <div className="plate">
              <div className="number">00</div>
              <div className="inscription">
                The Beginning<em>Every journey begins within.</em>
              </div>
              <svg
                viewBox="0 0 210 360"
                preserveAspectRatio="none"
                fill="none"
                stroke="#f7dea3"
                strokeWidth=".7"
              >
                <defs>
                  <g id="filigree">
                    <path d="M0 51Q1 4 51 0M6 6Q30 6 6 25Q30 6 6 6M3 47C3 16 38 6 32 20Q28 24 27 18M47 3C16 3 6 38 20 32Q24 28 18 27M10 9L27 27" />
                    <path
                      d="M0 -6Q1 0 5 0Q0 1 0 6Q-1 0 -5 0Q0 -1 0 -6"
                      fill="#f9db9a"
                      transform="translate(27 27)"
                    />
                  </g>
                </defs>
                <rect x="6" y="6" width="198" height="348" rx="6" />
                <rect x="10" y="10" width="190" height="340" rx="19" strokeWidth=".38" />
                <use href="#filigree" x="6" y="6" />
                <use href="#filigree" transform="translate(204 6) scale(-1 1)" />
                <use href="#filigree" transform="translate(6 354) scale(1 -1)" />
                <use href="#filigree" transform="translate(204 354) scale(-1 -1)" />
              </svg>
            </div>
          </div>
        </div>
      )}
      <button className="skip-film" type="button">
        Skip intro <ArrowRight size={17} strokeWidth={1.35} />
      </button>
    </div>
  );
}
