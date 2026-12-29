export const site = {
  name: "The Bloomessa",
  founder: "Kanchan",
  url: "https://thebloomessa.com",
  phone: "+918851484949",
  displayPhone: "+91 88514 84949",
  instagram: "https://www.instagram.com/the_bloomessa/",
  handle: "@the_bloomessa",
  credit: "https://www.ignitexsolution.com/",
  description:
    "Online tarot readings and intuitive guidance with Kanchan. Explore personal questions, discover spiritual practices and book a one-to-one session at The Bloomessa.",
  disclaimer:
    "Tarot readings and spiritual guidance are offered for personal reflection and spiritual exploration. They are not a substitute for medical care, psychological treatment or professional advice.",
};
const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? site.phone.slice(1);
export function whatsapp(
  message = "Hi Kanchan, I discovered The Bloomessa through your website. I would love to know more about your sessions.",
) {
  return /^[1-9]\d{7,14}$/.test(number)
    ? "https://wa.me/" + number + "?text=" + encodeURIComponent(message)
    : null;
}
export const navigation = [
  ["Home", "/"],
  ["About", "/about"],
  ["Offerings", "/offerings"],
  ["Journal", "/journal"],
  ["Contact", "/contact"],
];
export const legal = [
  ["Privacy Policy", "/privacy-policy"],
  ["Terms", "/terms"],
  ["Disclaimer", "/disclaimer"],
];
export const questions = [
  [
    "What happens during a tarot reading?",
    "You bring a question or a situation. Kanchan draws cards and talks through the imagery with you. You can ask questions, disagree with an interpretation or pause. The decisions stay with you.",
  ],
  [
    "Do I need to prepare anything before my session?",
    "A quiet spot and a little time for yourself are enough. If you like, write down one open question, such as “What am I overlooking in this decision?”",
  ],
  [
    "Are sessions conducted online?",
    "Yes, sessions take place online. Kanchan will share the connection details with you when you arrange a time.",
  ],
  [
    "What if I’m unsure which offering to choose?",
    "You can send a short note about what you’re looking for. Kanchan can explain the different formats before you decide. There’s no need to share private details.",
  ],
  [
    "How do I book a session?",
    "Send Kanchan a message on WhatsApp, Instagram or the contact page. Ask about available times, the fee and the session format. Your booking is arranged directly with Kanchan.",
  ],
  ["Is spiritual guidance a replacement for therapy?", "No. " + site.disclaimer],
];
