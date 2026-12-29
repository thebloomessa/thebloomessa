import Image from "next/image";
import { meta, Crumbs, Schema, person } from "@/lib/seo";
import { offerings } from "@/content/services";
import { site } from "@/content/site";
import { Chat, CTA } from "@/components/ornaments";
import { FAQ, Sunrise } from "@/components/Editorial";
export const metadata = meta(
  "/offerings",
  "Personal Tarot Readings & Intuitive Guidance Online",
  "Compare online tarot readings, spiritual self-exploration, intuitive guidance and mentorship. Ask Kanchan for current session details and availability.",
);
export default function Offerings() {
  return (
    <>
      <Schema
        items={offerings.map((s) => ({
          "@type": "Service",
          name: s.title,
          description: s.intro,
          url: site.url + "/offerings#" + s.slug,
          provider: { "@id": person },
        }))}
      />
      <div className="wrap standalone services">
        <Crumbs name="Offerings" path="/offerings" />
        <h1>
          Ways to <em>work together.</em>
        </h1>
        <p>Every journey is different. Explore what feels right for you.</p>
        <nav aria-label="Offerings">
          {offerings.map((s) => (
            <a key={s.slug} href={"#" + s.slug}>
              {s.title}
            </a>
          ))}
        </nav>
        {offerings.map((s, i) => (
          <section className="split" key={s.slug} id={s.slug}>
            <Image
              loading={i === 0 ? "eager" : "lazy"}
              width={617}
              height={617}
              alt={s.alt}
              src={"/art/" + s.image + ".webp"}
              sizes="(max-width: 760px) 80vw, (max-width: 1320px) 36vw, 480px"
            />
            <div>
              <div className="label">
                0{i + 1} · {s.format}
              </div>
              <h2>{s.title}</h2>
              <p>{s.expect}</p>
              <h3>What’s included</h3>
              <p>{s.included}</p>
              <details>
                <summary>Fees &amp; booking details</summary>
                <p>
                  {s.price || "Enquire about current session details."} {s.duration}{" "}
                  {s.booking || "Message Kanchan to arrange a session."}{" "}
                  {s.availability || "Ask about the duration and available times."}{" "}
                  {s.cancellation ||
                    "Please check the cancellation and rescheduling terms with Kanchan before booking."}
                </p>
              </details>
              <div className="actions">
                <Chat className="btn gold" service={s.title}>
                  Enquire on WhatsApp
                </Chat>
                <CTA href={"/contact?offering=" + s.slug} className="inline-link">
                  Contact Kanchan
                </CTA>
              </div>
            </div>
          </section>
        ))}
      </div>
      <FAQ />
      <Sunrise />
    </>
  );
}
