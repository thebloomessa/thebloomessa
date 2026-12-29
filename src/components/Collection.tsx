"use client";
import { useState } from "react";
import Image from "next/image";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { offerings } from "@/content/services";
import { CTA, Chat } from "./ornaments";
export function Collection() {
  const [current, set] = useState(0);
  return (
    <section className="collection" id="offerings">
      <div className="wrap">
        <div className="section-head">
          <div>
            <div className="label">Offerings</div>
            <h2>
              Ways to <em>work together.</em>
            </h2>
          </div>
          <p>
            Every journey is different. <br />
            Explore what feels right for you.
          </p>
        </div>
        <div className="showcase">
          <div className="inventory">
            {offerings.map((s, i) => (
              <div
                key={s.slug}
                className="service-line"
                onMouseEnter={(e) => {
                  if (
                    matchMedia("(hover:hover)").matches &&
                    !e.currentTarget.parentElement?.querySelector(":focus-visible")
                  )
                    set(i);
                }}
              >
                <h3>
                  <button
                    aria-expanded={current === i}
                    aria-controls={"more-" + s.slug}
                    onClick={() => set(i)}
                  >
                    <span>0{i + 1}</span>
                    {s.title}
                    {current === i ? <ArrowDownRight /> : <ArrowUpRight />}
                  </button>
                </h3>
                <div id={"more-" + s.slug} hidden={current !== i}>
                  <p>{s.intro}</p>
                  <div className="actions">
                    <CTA href={"/offerings#" + s.slug} className="inline-link">
                      View details
                    </CTA>
                    <Chat className="inline-link" service={s.title}>
                      Enquire on WhatsApp
                    </Chat>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div
            className="vignette"
            onPointerMove={(e) => {
              const t = e.currentTarget,
                b = t.getBoundingClientRect();
              t.style.setProperty("--tilt", ((e.clientX - b.x - b.width / 2) / b.width) * 15 + "deg");
            }}
            onPointerLeave={(e) => e.currentTarget.style.removeProperty("--tilt")}
          >
            {offerings.map((s, i) => (
              <Image
                key={s.slug}
                aria-hidden={current !== i}
                className={current === i ? "lit" : ""}
                alt={s.alt}
                src={"/art/" + s.image + ".webp"}
                width={617}
                height={617}
                sizes="(max-width: 760px) 60vw, (max-width: 1300px) 36vw, 480px"
              />
            ))}
          </div>
        </div>
        <CTA href="/offerings" className="btn">
          Explore All Offerings
        </CTA>
      </div>
    </section>
  );
}
