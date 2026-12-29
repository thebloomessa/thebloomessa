import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { Download, RefreshCw, X } from "lucide-react";
import type { Card } from "@/content/cards";
import { CTA, Ornament } from "../ornaments";
import { track } from "@/lib/analytics";
import { saveCard } from "./saveCard";
export function Reading({
  card,
  from,
  close,
  quiet,
}: {
  card: Card;
  from: DOMRect;
  close: () => void;
  quiet: boolean;
}) {
  const modal = useRef<HTMLDialogElement>(null),
    cover = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState("");
  useLayoutEffect(() => {
    const dialog = modal.current!,
      face = cover.current!;
    dialog.showModal();
    const end = face.getBoundingClientRect();
    const dx = from.x + from.width / 2 - end.x - end.width / 2,
      dy = from.y + from.height / 2 - end.y - end.height / 2;
    const flip = face.animate(
      [
        {
          transform:
            "translate(" + dx + "px," + dy + "px) scale(" + from.height / end.height + ") rotateY(0deg)",
        },
        { transform: "translate(0,0) scale(1.03) rotateY(24deg)", offset: 0.36 },
        { transform: "rotateY(180deg)" },
      ],
      { duration: quiet ? 0 : 1460, fill: "both", easing: "cubic-bezier(.36,0,.22,1)" },
    );
    flip.onfinish = () => track("tarot_card_revealed");
    return () => {
      flip.cancel();
      dialog.close();
    };
  }, [from, quiet]);
  async function download() {
    try {
      setStatus("Preparing your card…");
      await saveCard(card);
      setStatus("Your image is ready.");
      track("tarot_card_downloaded");
    } catch {
      setStatus("Couldn’t prepare the image. Please try again.");
    }
  }
  return (
    <dialog
      ref={modal}
      aria-labelledby="your-card"
      aria-describedby="your-message"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className={"reading card-" + card.slug}
    >
      <button autoFocus type="button" className="round close" onClick={close} aria-label="Close reflection">
        <X />
      </button>
      <div className="reading-body">
        <div className="special" aria-hidden="true">
          {card.slug === "star" && (
            <svg className="constellation" viewBox="0 0 330 300">
              <path pathLength="1" d="M16 220 60 180 168 212 190 96 269 43 317 127 246 138 190 96" />
            </svg>
          )}
          <div className="aura" style={{ backgroundImage: "url(" + card.src + ")" }} />
          {[...Array(18)].map((_, i) => (
            <i
              key={i}
              style={{
                left: ((i * 47) % 123) - 10 + "%",
                top: ((i * 29) % 90) + 20 + "%",
                animationDelay: i * 0.09 + "s",
              }}
            />
          ))}
          <div ref={cover} className="flip">
            <div className="reverse" />
            <div className="face">
              <small>{card.number}</small>
              <Image src={card.src} alt="" width={331} height={502} unoptimized loading="eager" />
              <span>{card.title}</span>
            </div>
          </div>
        </div>
        <div className="result">
          <Ornament />
          <h2 id="your-card">{card.title}</h2>
          <p id="your-message" aria-live="polite">
            {card.message}
          </p>
          <CTA href="/offerings#tarot">Explore a Personal Tarot Reading</CTA>
          <div className="save-row">
            <button onClick={download}>
              <Download size={16} /> Save My Card
            </button>
            <button onClick={close}>
              <RefreshCw size={15} /> Draw Again
            </button>
          </div>
          <small role="status">{status}</small>
        </div>
      </div>
    </dialog>
  );
}
