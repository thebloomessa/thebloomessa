import { meta } from "@/lib/seo";
import { site } from "@/content/site";
import { Policy } from "@/components/Policy";
export const metadata = meta("/disclaimer", "Disclaimer", site.disclaimer);
export default function Disclaimer() {
  return (
    <Policy name="Disclaimer" path="/disclaimer">
      <p>{site.disclaimer}</p>
      <h2>About the cards</h2>
      <p>
        The website randomly chooses a card and a prewritten prompt. It doesn’t evaluate your circumstances or
        predict what will happen. A personal reading is a conversation about possibilities. No outcome is
        guaranteed.
      </p>
      <p>
        For questions about your health, finances or legal situation, please turn to a qualified professional
        in that field.
      </p>
    </Policy>
  );
}
