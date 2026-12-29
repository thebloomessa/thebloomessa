import { meta } from "@/lib/seo";
import { Journal } from "@/components/Editorial";
export const metadata = meta(
  "/journal",
  "Journal of Tarot & Self-Discovery",
  "Read Kanchan’s letters on learning to trust yourself, making space for your younger self and getting ready for your first online tarot reading.",
);
export default function Library() {
  return <Journal full />;
}
