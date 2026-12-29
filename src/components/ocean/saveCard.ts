import type { Card } from "@/content/cards";
import { site } from "@/content/site";
export async function saveCard(card: Card) {
  const image = new Image(),
    mark = new Image();
  image.src = card.src;
  mark.src = "/mark.svg";
  await Promise.all([
    image.decode(),
    mark.decode(),
    document.fonts.load("500 68px Bloom"),
    document.fonts.load("italic 500 62px Bloom"),
    document.fonts.load("500 32px Body"),
  ]);
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1920;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw Error("Canvas unavailable");
  const night = ctx.createRadialGradient(540, 690, 42, 540, 690, 1130);
  night.addColorStop(0, "#154171");
  night.addColorStop(1, "#030b18");
  ctx.fillStyle = night;
  ctx.fillRect(0, 0, 1080, 1920);
  ctx.strokeStyle = "#d8bc87";
  ctx.lineWidth = 2;
  ctx.strokeRect(42, 42, 996, 1836);
  ctx.drawImage(mark, 487, 90, 106, 112);
  ctx.textAlign = "center";
  ctx.font = "500 68px Bloom";
  ctx.fillStyle = "#f4f1e9";
  ctx.fillText(site.name, 540, 274);
  ctx.drawImage(image, 280, 355, 520, 786);
  ctx.strokeRect(268, 343, 544, 810);
  ctx.fillStyle = "#e4c58d";
  ctx.font = "500 68px Bloom";
  ctx.fillText(card.title, 540, 1274);
  ctx.fillStyle = "#faf7f0";
  ctx.font = "italic 500 62px Bloom";
  const lines: string[] = [];
  let line = "";
  for (const word of card.message.split(" ")) {
    if (ctx.measureText(line + " " + word).width > 820) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  lines.push(line);
  lines.forEach((s, i) => ctx.fillText(s, 540, 1490 + (i - (lines.length - 1) / 2) * 78));
  ctx.fillStyle = "#e4c58d";
  ctx.font = "500 32px Body";
  ctx.fillText(new URL(site.url).hostname, 540, 1790);
  const anchor = document.createElement("a");
  anchor.href = canvas.toDataURL("image/png");
  anchor.download = "Bloomessa-" + card.slug + ".png";
  anchor.click();
}
