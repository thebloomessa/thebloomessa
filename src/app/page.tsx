import { Ocean } from "@/components/ocean/Ocean";
import { meta } from "@/lib/seo";
import { site } from "@/content/site";
import { Garden } from "@/components/Garden";
import { Collection } from "@/components/Collection";
import { Founder, FAQ, Journal, Sunrise } from "@/components/Editorial";
export const metadata = meta("/", "The Bloomessa | Online Tarot Readings with Kanchan", site.description);
export default function Home() {
  return (
    <>
      {/* Start just the matching ocean composition before the intro hydrates. */}
      <link
        rel="preload"
        as="image"
        href="/art/mobile.webp"
        fetchPriority="high"
        media="(max-width: 760px) and (max-aspect-ratio: 2/3)"
      />
      <link
        rel="preload"
        as="image"
        href="/art/ocean.webp"
        fetchPriority="high"
        media="not all and (max-width: 760px) and (max-aspect-ratio: 2/3)"
      />
      <Ocean />
      <Garden />
      <Founder />
      <Collection />
      <Journal />
      <FAQ />
      <Sunrise />
    </>
  );
}
