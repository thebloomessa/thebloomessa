import { notFound } from "next/navigation";
import Image from "next/image";
import { articles, readingTime } from "@/content/articles";
import { site } from "@/content/site";
import { meta, Schema, Crumbs, org, person } from "@/lib/seo";
import { Share } from "@/components/Share";
import { CTA } from "@/components/ornaments";
type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return articles.map(({ slug }) => ({ slug }));
}
async function findArticle({ params }: Props) {
  const { slug } = await params;
  return articles.find((a) => a.slug === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const a = await findArticle(props);
  return meta("/journal/" + a.slug, a.title, a.description, "/art/" + a.image + ".webp");
}
export default async function Letter(props: Props) {
  const a = await findArticle(props),
    path = "/journal/" + a.slug,
    url = site.url + path,
    image = "/art/" + a.image + ".webp";
  return (
    <article className="ivory standalone article">
      <Schema
        items={[
          {
            "@type": "BlogPosting",
            headline: a.title,
            image: site.url + image,
            description: a.description,
            datePublished: a.date,
            dateModified: a.date,
            mainEntityOfPage: url,
            author: { "@id": person },
            publisher: { "@id": org },
          },
        ]}
      />
      <div className="wrap">
        <Crumbs path={path} name={a.title} />
        <header className="split">
          <div>
            <div className="label">
              {a.category} · {readingTime(a)}
            </div>
            <h1>{a.title}</h1>
            <p>
              By {site.founder} ·{" "}
              <time dateTime={a.date}>
                {new Date(a.date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}
              </time>
            </p>
          </div>
          <Image
            loading="eager"
            alt={a.alt}
            width={617}
            height={617}
            src={image}
            sizes="(max-width:760px) 85vw, 36vw"
          />
        </header>
        <div className="prose">
          {a.sections.map(([heading, text]) => (
            <div key={text}>
              {heading && <h2>{heading}</h2>}
              <p>{text}</p>
            </div>
          ))}
          <Share url={url} title={a.title} />
          <CTA href="/offerings#tarot" className="btn dark">
            Discover Tarot Readings
          </CTA>
          <h2>More letters</h2>
          {articles
            .filter((other) => other !== a)
            .map((o) => (
              <div key={o.slug}>
                <CTA className="inline-link" href={"/journal/" + o.slug}>
                  {o.title}
                </CTA>
              </div>
            ))}
        </div>
      </div>
    </article>
  );
}
