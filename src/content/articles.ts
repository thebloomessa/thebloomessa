export const articles = [
  {
    slug: "learning-to-trust-yourself-again",
    title: "Learning to Trust Yourself Again",
    category: "Self-trust",
    date: "2026-12-28",
    image: "compass",
    alt: "A brass compass on a page of celestial maps",
    description: "A small practice for hearing your own preferences before asking what everyone else thinks.",
    sections: [
      [
        "",
        "Imagine opening a menu with a friend. You know what you want until they ask if you’d like to share. You hear yourself say, “Anything’s fine.” On the way home, you’re still thinking about the dish you didn’t order.",
      ],
      [
        "",
        "I like starting with tiny moments like this. It’s easier to recognise a preference about dinner than to answer a question about the next five years of your life.",
      ],
      [
        "Before you ask the group chat",
        "The next time you reach for your phone to ask what someone else would do, try finishing this sentence first. “If I knew everyone would understand, I’d choose…” Write your answer somewhere private.",
      ],
      [
        "",
        "Then ask for advice if you want it. Notice what changes. Did someone offer information you were missing? Or did their certainty feel like a relief because you were tired of deciding? Both are worth knowing.",
      ],
      [
        "Keep a small promise",
        "Pick one thing this week that you can reasonably give yourself. Ten quiet minutes after work. A walk without headphones. Dinner at the place you actually wanted to try.",
      ],
      [
        "",
        "At the end of the week, ask what made it easy or difficult to follow through. Try to answer the way you would if a friend were asking. You’re getting to know someone whose opinion matters.",
      ],
    ],
  },
  {
    slug: "your-first-tarot-reading",
    title: "What to Expect From Your First Tarot Reading",
    category: "Tarot",
    date: "2026-12-28",
    image: "deck",
    alt: "Three gold and sapphire cards on a star chart",
    description: "How to frame a question, take part in the conversation and decide what to keep afterwards.",
    sections: [
      [
        "",
        "A good place to begin is the sentence you keep turning over in your head. “I think I want to move, but I feel guilty about leaving.” That’s enough to start a conversation.",
      ],
      [
        "Bring a question with room in it",
        "Try asking what you want to understand. “Will I move this year?” leaves little room to explore your choices. “What do I want from a new home, and what am I afraid to leave behind?” gives us a place to begin.",
      ],
      [
        "Looking at the cards",
        "During an online reading with me, we talk about the images on the cards as they come up. Say we’re looking at a figure with a lantern. I might ask what catches your attention. Perhaps it’s the light. Perhaps it’s how far away the nearest house looks.",
      ],
      [
        "",
        "You can say that an interpretation doesn’t fit. You can ask to look again, take a moment or move on. You know the context of your life better than a deck of cards can.",
      ],
      [
        "Afterwards",
        "Write down one thing you want to think about and one thing you can check in the real world. For a move, that might mean calling someone who lives in the neighbourhood. Let the reading be a prompt. Leave the decision in your hands.",
      ],
    ],
  },
  {
    slug: "a-letter-to-my-younger-self",
    title: "A Letter to My Younger Self",
    category: "Letters",
    date: "2026-12-28",
    image: "lantern",
    alt: "An open book and a small light among blue flowers",
    description: "For the younger part of you that still wonders whether there’s room to change your mind.",
    sections: [
      ["", "Dear younger me,"],
      [
        "",
        "You can put your bag down. Nobody needs an answer this minute. There’s a chair by the window and the last of the afternoon light is falling across the floor. Sit here with me for a while.",
      ],
      [
        "",
        "I know how carefully you listen for a change in someone’s voice. How quickly you start looking for the right thing to say. I wonder what you would tell me if you knew you didn’t have to make me happy.",
      ],
      [
        "",
        "Tell me what you would do with a whole Sunday to yourself. Tell me which song you would play twice. Tell me about the thing you loved before you found out whether you were good at it.",
      ],
      [
        "",
        "You’ll change your mind about some big things. You’ll disappoint a few people you care about. You’ll also find people who ask what you think and leave enough silence for you to work out the answer.",
      ],
      [
        "",
        "I want to be one of those people for you. So I’ll sit here for a little longer. Whenever you’re ready, I’m listening.",
      ],
      ["", "With love, Kanchan"],
    ],
  },
];
export type Article = (typeof articles)[number];
export const readingTime = (a: Article) =>
  Math.max(1, Math.ceil(a.sections.flat().join(" ").split(/\s+/).length / 200)) + " min read";
