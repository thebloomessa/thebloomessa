"use client";
import { useId, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useQuiet } from "./chrome";
export function Flower() {
  const id = useId().replace(/[^a-z0-9]/gi, "");
  return (
    <svg className="flower" viewBox="0 0 320 220" fill="none" aria-hidden="true">
      <defs>
        <linearGradient x2="0" y2="1" id={id}>
          <stop stopColor="#d8edfc" />
          <stop offset=".22" stopColor="#72aee7" />
          <stop offset=".72" stopColor="#254e93" />
          <stop offset="1" stopColor="#101834" />
        </linearGradient>
        <g id={id + "petal"} stroke="#c2e7ff" strokeWidth=".65">
          <path d="M160 176Q105 114 138 67Q158 40 160 18Q216 105 160 176Z" fill={"url(#" + id + ")"} />
          <path d="M160 24Q151 85 160 166M160 50Q195 94 160 166M153 56Q123 103 160 166" opacity=".6" />
        </g>
      </defs>
      {[
        [-64, 0.94],
        [64, 0.94],
        [-33, 0.92],
        [33, 0.92],
        [0, 1],
        [-80, 0.79],
        [80, 0.79],
        [-49, 0.75],
        [49, 0.75],
        [-25, 0.68],
        [25, 0.68],
        [0, 0.54],
      ].map(([angle, scale], i) => (
        <g
          key={i}
          transform={"translate(160 176) rotate(" + angle + ") scale(" + scale + ") translate(-160 -176)"}
        >
          <use href={"#" + id + "petal"} className="petal" />
        </g>
      ))}
      <path
        d="M20 184Q145 180 250 185T40 193M107 206Q148 211 201 205"
        stroke="#d8bc87"
        pathLength="1"
        className="ink"
      />
      {[-1, 1].map((sign) => (
        <g key={sign} transform={"translate(160 175) scale(" + sign + " 1)"}>
          {Array.from({ length: 9 }, (_, i) => (
            <circle
              key={i}
              cx={i * 13 + 9}
              cy={-15 - ((i * 41) % 118)}
              r={(i % 3) * 0.7 + 0.7}
              fill="#f4d594"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
export function Garden() {
  const ref = useRef<HTMLElement>(null),
    quiet = useQuiet();
  useLayoutEffect(() => {
    if (quiet) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".depth-art", {
        scale: 1.15,
        yPercent: -6,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      const lines = gsap.utils.toArray<HTMLElement>(".verse > *");
      lines.forEach((line) =>
        gsap.from(line, {
          opacity: 0,
          y: 25,
          scrollTrigger: { trigger: line, start: "top 94%", end: "top 65%", scrub: 0.4 },
        }),
      );
      gsap
        .timeline({ scrollTrigger: { trigger: ".flower", start: "top 85%", end: "bottom 62%", scrub: 0.5 } })
        .from(".petal", {
          scaleX: 0.25,
          scaleY: 0.55,
          rotation: (i) => (i % 2 === 0 ? 39 : -39),
          svgOrigin: "160 176",
          stagger: 0.06,
          opacity: 0.3,
        })
        .from(".flower circle", { y: 32, opacity: 0 }, "<")
        .from(".ink", { strokeDasharray: 1, strokeDashoffset: 1 }, "<");
    }, ref);
    return () => ctx.revert();
  }, [quiet]);
  return (
    <section className="garden" ref={ref}>
      <div className="depth-art" />
      <div className="wrap">
        <div className="verse">
          <p>Maybe you’ve spent years being strong.</p>
          <p>
            Maybe you’ve become so good at caring for others that somewhere along the way, you forgot what you
            needed.
          </p>
          <h2>
            You deserve a little
            <br />
            <em>tenderness, too.</em>
          </h2>
        </div>
        <div className="bloom">
          <Flower />
          <p>
            What if you gave yourself
            <br />
            <em>permission to bloom?</em>
          </p>
        </div>
      </div>
    </section>
  );
}
