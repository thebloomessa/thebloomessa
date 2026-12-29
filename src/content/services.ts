export type Offering = {
  slug: string;
  title: string;
  image: string;
  alt: string;
  intro: string;
  expect: string;
  included: string;
  format: string;
  duration?: string;
  price?: string;
  availability?: string;
  cancellation?: string;
  booking?: string;
};
export const offerings: Offering[] = [
  {
    slug: "tarot",
    title: "Tarot Readings",
    image: "deck",
    alt: "Golden lotus tarot deck on a midnight table",
    intro: "Explore your questions through a personal tarot reading.",
    format: "One-to-one, online",
    expect:
      "Bring a question about a relationship, a decision or a change in your life. We’ll look at the cards together and talk about what you recognise in their symbols.",
    included:
      "A personal card reading and space to ask open questions. You decide which ideas to take with you.",
  },
  {
    slug: "guidance",
    title: "Intuitive Guidance",
    image: "compass",
    alt: "An antique compass engraved with stars",
    intro: "A quiet conversation about your choices and personal direction.",
    format: "One-to-one, online",
    expect:
      "Sometimes a question gets tangled up in other people’s expectations. We can slow down and listen for your own preferences, including any hesitation.",
    included: "A guided conversation about what matters to you and a chance to consider your next step.",
  },
  {
    slug: "exploration",
    title: "Spiritual Self-Exploration",
    image: "lotus",
    alt: "Blue water lily opening under the moon",
    intro: "Get curious about familiar patterns, your inner life and the ways you connect with yourself.",
    format: "Online",
    expect:
      "You might be drawn to inner child reflection, feminine energy or body awareness. You can also ask about Akashic Records as a spiritual lens on relationships, repeated patterns and possibilities.",
    included:
      "Space to explore a theme through conversation and reflection. Ask Kanchan which practices are currently available.",
  },
  {
    slug: "mentorship",
    title: "Personal Mentorship",
    image: "lantern",
    alt: "Golden lantern beside an open illustrated manuscript",
    intro: "A longer conversation, carried over several meetings at your pace.",
    format: "Ongoing, online",
    expect:
      "If you’d like to return to a question over time, ask about working together across a series of sessions. Start by discussing the rhythm that would work for you.",
    included:
      "Individual conversations with room to revisit earlier reflections. Agree on the scope and number of meetings before booking.",
  },
];
