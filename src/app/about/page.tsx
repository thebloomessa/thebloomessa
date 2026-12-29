import { meta } from "@/lib/seo";
import { Founder, Sunrise } from "@/components/Editorial";
export const metadata = meta(
  "/about",
  "Meet Kanchan, Founder & Online Tarot Reader",
  "A letter from Kanchan about finding her own voice and how she approaches personal tarot readings and intuitive guidance online.",
);
export default function About() {
  return (
    <>
      <Founder full />
      <Sunrise />
    </>
  );
}
