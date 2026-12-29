export const smooth = (from: number, to: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
export type SeaState = {
  progress: number;
  birth: number;
  aperture: number;
  hover: number;
  selected: number;
  mouseX: number;
  mouseY: number;
  tapX: number;
  tapY: number;
  tapTime: number;
};
export function placement(index: number, width: number, height: number, progress: number) {
  const side = index - 1;
  const w = Math.min(width * 0.228, height * 0.212, 262);
  const h = (w * 12) / 7;
  const rise = smooth(
    0.31 + (index === 1 ? 0 : index === 0 ? 0.064 : 0.115),
    0.79 + (index === 1 ? 0 : 0.075),
    progress,
  );
  const fan = smooth(0.51, 0.88, progress);
  const water = Math.min(height * 0.765, height * 0.54 + h * 0.71);
  const x = width / 2 + side * w * (1.08 + fan * 0.25);
  const y = water + h * 0.43 * (1 - rise) - (water - height * 0.528 - Math.abs(side) * h * 0.106) * rise;
  const angle = side * 12 * fan;
  return { w, h, x, y, water, rise, angle, opacity: smooth(0.155, 0.35, progress) };
}
