export const cards = [
  ["moon", "You are allowed to sit with uncertainty. Not every answer needs to arrive today."],
  ["star", "Even in the quietest moments, there is still room for hope."],
  ["bloom", "You are allowed to grow at your own pace. Every season has its own meaning."],
  ["ocean", "You can feel deeply without having to understand everything at once."],
  ["lighthouse", "What would help you feel a little more grounded today?"],
  ["pearl", "Your worth has never depended on how much you can give to others."],
  ["garden", "What part of your life deserves a little more care and attention?"],
  ["dawn", "Every morning offers another opportunity to begin gently."],
  ["butterfly", "You are allowed to change your mind, your direction and your dreams."],
].map(([slug, message], i) => ({
  slug,
  title: "The " + slug[0].toUpperCase() + slug.slice(1),
  src: "/cards/" + slug + ".webp",
  number: ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"][i],
  message,
}));
export type Card = (typeof cards)[number];
