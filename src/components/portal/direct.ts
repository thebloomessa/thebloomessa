import gsap from "gsap";
import { portal as cfg } from "./config";
import { smooth, type SeaState } from "../ocean/geometry";

export function direct(film: HTMLElement, sea: SeaState, finish: () => void) {
  const select = gsap.utils.selector(film);
  const stage = film.parentElement!;
  const view = stage.querySelector<HTMLElement>(".vista")!;
  const { clientWidth: w, clientHeight: h } = stage;
  const narrow = w < 760;
  const cardWidth = Math.min(h * 0.32, w * 0.57, 365);
  const front = cardWidth * 1.24;
  const clock = { time: 0 };
  const gate = select(".gateway")[0] as HTMLElement;
  const image = stage.querySelector<HTMLElement>(".poster img")!;
  const debug = cfg.debug ? new URLSearchParams(location.search).get("intro") : null;
  const frame = debug?.startsWith("frame-") ? Number(debug.slice(6)) : NaN;
  const frozen = Number.isFinite(frame) && frame > 0 && frame < 7;
  const tl = gsap.timeline({ paused: true, defaults: { ease: "power2.inOut" }, onComplete: finish });
  // One plane spans the viewport. Its crop opens beyond the viewport as the
  // lens pulls back from a portrait view of the very same sky and water.

  const portrait = matchMedia("(max-width:760px) and (max-aspect-ratio:2/3)").matches;
  const mix = gsap.utils.interpolate;
  function compose() {
    const time = clock.time;
    view.classList.toggle("revealed", time >= 3.5);
    film.style.setProperty("--edge", String(smooth(3.73, 3.84, time)));
    sea.birth = time;
    const opening = smooth(cfg.enter, cfg.end, time);
    const angle = -90 * Math.pow(1 - Math.min(1, Math.max(0, (time - cfg.edge) / 0.32)), 3);
    const x = mix(front / 2, Math.max(front / 2, w * 0.58), opening);
    const y = mix((front * 6) / 7, Math.max((front * 6) / 7, h * 0.64), opening);
    const rotate = "perspective(" + Math.max(h * 1.55, 900) + "px) rotateY(" + angle + "deg)";
    sea.aperture = time >= cfg.edge ? 1 - opening : 0;
    if (time < cfg.edge) {
      view.style.opacity = String(1 - smooth(2.89, 3.48, time));
      view.style.clipPath = "none";
      view.style.transform = "none";
      gate.style.opacity = "0";
      return;
    }
    const clip = "inset(" + (h / 2 - y) + "px " + (w / 2 - x) + "px round " + (1 - opening) * 14 + "px)";
    view.style.opacity = "1";
    view.style.clipPath = clip;
    view.style.transform = rotate;
    gate.style.opacity = String(1 - smooth(cfg.enter + 0.31, cfg.end - 0.09, time));
    // Keep the inscription's layout stable during the move through the frame.
    gate.style.transform =
      "translate(-50%,-50%) " + rotate + " scale(" + (2 * x) / front + "," + (y * 7) / (6 * front) + ")";
    // Match the hero poster in the CSS-only path, including the final object position.
    if (!stage.classList.contains("enhanced")) {
      const width = Math.min(w, 2 * x),
        height = Math.min(h, 2 * y);
      image.style.width = width + "px";
      image.style.height = height + "px";
      image.style.transform = "translate(" + (w - width) / 2 + "px," + (h - height) / 2 + "px)";
      image.style.objectPosition =
        mix(portrait ? 0.5 : 0.898, portrait ? 0.5 : w <= 1020 ? 0.71 : 0.62, opening) * 100 +
        "% " +
        (portrait ? 0 : 50) +
        "%";
    }
    stage.style.setProperty("--shade", String(opening));
  }
  // Save direct writes for restoration on skip, interruption and unmount.
  const remember = [view, gate, image].map((el) => [el, el.style.cssText] as const);
  gate.style.width = front + "px";
  gate.style.height = (12 * front) / 7 + "px";
  tl.to(clock, { time: cfg.end, duration: cfg.end, ease: "none", onUpdate: compose }, 0)
    .set(select(".descent"), { xPercent: -50, yPercent: -94 }, 0)
    .set(select(".archive"), { width: cardWidth, xPercent: -50, yPercent: -50 }, 0)
    .fromTo(
      select(".motes i"),
      { opacity: 0, y: 24 },
      {
        opacity: (i) => 0.2 + ((i * 7) % 9) / 14,
        y: (i) => -16 - ((i * 13) % 67),
        duration: 3.2,
        stagger: 0.008,
        ease: "sine.out",
      },
      0,
    )
    .to(select(".motes"), { opacity: 0, duration: 0.52 }, cfg.enter)
    .from(
      select(".crystal"),
      { scale: 0.57, opacity: 0, duration: 0.41, transformOrigin: "50% 64%", ease: "power2.out" },
      0,
    )
    .to(select(".lens-sea"), { x: 8, y: 3, duration: 1 }, 0)
    .to(
      select(".descent"),
      { y: h * 0.166, scaleX: 0.82, scaleY: 1.18, ease: "power3.in", duration: 0.43 },
      0.6,
    )
    .to(
      select(".crystal"),
      { scaleY: 0.1, scaleX: 1.22, opacity: 0, duration: 0.085, transformOrigin: "50% 94%" },
      0.998,
    )
    .fromTo(
      select(".pool b"),
      { rotationX: 74, scale: 0.02, opacity: 0 },
      { scale: 1.13, opacity: 0.8, stagger: 0.085, duration: 0.6, ease: "power2.out" },
      cfg.impact,
    )
    .to(select(".pool b"), { opacity: 0, scale: 1.52, duration: 0.59, stagger: 0.085 }, 1.63)
    .fromTo(
      select(".pool svg"),
      { scale: 0.12, opacity: 0 },
      { scale: 1, opacity: 0.91, duration: 0.15, ease: "power3.out" },
      1.02,
    )
    .to(select(".pool svg"), { scaleY: 0.01, scaleX: 1.3, opacity: 0, duration: 0.19 }, 1.17)
    .fromTo(
      select(".pool i"),
      { x: 0, y: 0, opacity: 0 },
      { x: (i) => Math.cos(i * 2.4) * cardWidth * 0.45, opacity: 1, duration: 0.25, ease: "power1.out" },
      1.046,
    )
    .to(
      select(".pool i"),
      { y: (i) => -cardWidth * (0.14 + ((i * 37) % 23) * 0.013), duration: 0.19, ease: "power2.out" },
      1.046,
    )
    .to(select(".pool i"), { opacity: 0, y: 3, duration: 0.23, stagger: 0.006, ease: "power2.in" }, 1.24)
    .fromTo(
      select(".archive"),
      { y: h * 0.16 },
      { y: -h * 0.077, duration: 1.62, ease: "power2.inOut" },
      1.06,
    )
    .fromTo(
      select(".dial"),
      { rotationX: 73, scale: 0.28, opacity: 0 },
      { rotationX: 3, scale: narrow ? 1.43 : 1.67, opacity: 1, duration: 0.91, ease: "power2.out" },
      1.06,
    )
    .fromTo(
      select(".orbit"),
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, stagger: 0.06, duration: 0.54, ease: "power1.out" },
      1.16,
    )
    .fromTo(
      select(".outer-work"),
      { rotation: -19, opacity: 0, svgOrigin: "0 0" },
      { rotation: 8, opacity: 1, duration: 0.84 },
      1.32,
    )
    .fromTo(
      select(".inner-work"),
      { rotation: 28, opacity: 0, svgOrigin: "0 0" },
      { rotation: -8, opacity: 1, duration: 0.75 },
      1.33,
    )
    .from(select(".phase"), { opacity: 0, duration: 0.26, stagger: 0.036 }, 1.43)
    .from(select(".cradle"), { opacity: 0, scale: 0.66, svgOrigin: "0 0", duration: 0.55 }, 1.59)
    .from(
      select(".sapphire"),
      { opacity: 0, scale: 0.24, transformOrigin: "50% 80%", duration: 0.48, ease: "power2.out" },
      1.67,
    );
  for (const petal of film.querySelectorAll<SVGGElement>(".corolla")) {
    const a = Number(petal.dataset.angle),
      j = Number(petal.dataset.layer);
    tl.fromTo(
      petal,
      { svgOrigin: "0 0", rotation: a * 0.08, scaleX: 0.25, scaleY: 0.74, skewX: a * 0.07 },
      { rotation: a, skewX: 0, scaleX: 1, scaleY: 0.94 + 0.06 * Math.cos(a), duration: 0.54 },
      1.71 + j * 0.117 + Math.abs(a) * 0.00053,
    );
  }
  tl.from(select(".stamens"), { opacity: 0, duration: 0.32 }, 2.12)
    .to(select(".dew"), { attr: { cy: -21 }, opacity: 0, duration: 0.51, stagger: 0.007 }, 2.12)
    .to(select(".dial"), { scale: 0.91, rotationX: 0, yPercent: 0, duration: 0.64 }, 2.44)
    .fromTo(
      select(".binding"),
      { clipPath: "inset(48% 49% round 48%)" },
      { clipPath: "inset(0% 0% round 4%)", duration: 0.68 },
      2.41,
    )
    .to(select(".sapphire"), { filter: "sepia(1) saturate(1.8) brightness(1.32)", duration: 0.36 }, 2.57)
    .to(select(".dial"), { opacity: 0, scale: 0.77, duration: 0.29 }, 2.84)
    .fromTo(select(".reflection"), { opacity: 0 }, { opacity: 0.19, duration: 0.36 }, 2.72)
    .fromTo(
      select(".foil"),
      { backgroundPosition: "110% 50%", opacity: 0 },
      { backgroundPosition: "-10% 50%", opacity: 1, duration: 0.81, ease: "sine.inOut" },
      2.87,
    )
    .fromTo(
      select(".signature-line"),
      { clipPath: "inset(0 50%)", opacity: 0 },
      { clipPath: "inset(0 0%)", opacity: 1, duration: 0.4 },
      2.86,
    )
    .to(select(".signature-line"), { opacity: 0, y: 12, duration: 0.32 }, 3.47)
    .to(select(".archive"), { y: 0, scale: 1.24, duration: 0.48, ease: "sine.inOut" }, 3.39)
    .to(select(".reflection"), { scaleX: 0, opacity: 0, duration: 0.36 }, 3.5)
    .to(
      select(".relic"),
      { rotationY: 90, rotationX: 0, ease: "power2.in", duration: cfg.edge - cfg.turn },
      cfg.turn,
    )
    .set(select(".archive"), { visibility: "hidden" }, cfg.edge)
    .to(select(".inscription,.number"), { opacity: 0, duration: 0.24 }, cfg.enter - 0.15)
    .to(select(".skip-film"), { opacity: 0, duration: 0.18 }, cfg.end - 0.23)
    .from(
      document.querySelector("header.mast"),
      { opacity: 0, y: -12, duration: 0.45, clearProps: "opacity,transform" },
      cfg.end - 0.21,
    )
    .from(
      stage.querySelectorAll(".intro-copy > :not(h1),.intro-copy h1 span,.beneath"),
      {
        opacity: 0,
        y: 18,
        duration: 0.55,
        stagger: 0.068,
        ease: "power2.out",
        clearProps: "opacity,transform",
      },
      cfg.end - 0.16,
    );
  tl.timeScale(tl.duration() / (narrow ? cfg.mobileSeconds : cfg.seconds));
  if (frozen) {
    tl.seek(frame, false);
    compose();
  } else tl.play();
  return () => {
    view.classList.remove("revealed");
    film.style.removeProperty("--edge");
    stage.style.removeProperty("--shade");
    for (const [node, css] of remember) node.style.cssText = css;
  };
}
