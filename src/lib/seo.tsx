import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
export const org = site.url + "/#organization",
  person = site.url + "/#kanchan";
export const entities = [
  {
    "@type": "Organization",
    "@id": org,
    name: site.name,
    url: site.url,
    logo: site.url + "/mark.svg",
    telephone: site.phone,
    sameAs: [site.instagram],
    founder: { "@id": person },
  },
  {
    "@type": "Person",
    "@id": person,
    name: site.founder,
    url: site.url + "/about",
    worksFor: { "@id": org },
  },
  {
    "@type": "WebSite",
    "@id": site.url + "/#website",
    url: site.url,
    name: site.name,
    publisher: { "@id": org },
  },
];
export function meta(path: string, name: string, description: string, image = "/social.jpg"): Metadata {
  const title = path === "/" ? name : name + " | " + site.name;
  const images = [{ url: site.url + image, alt: name }];
  return {
    title,
    description,
    alternates: { canonical: site.url + path },
    openGraph: {
      type: path.startsWith("/journal/") ? "article" : "website",
      siteName: site.name,
      url: site.url + path,
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export function Schema({ items }: { items: object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", "@graph": items }).replace(
          /</g,
          "\\u003c",
        ),
      }}
    />
  );
}
export function Crumbs({ name, path }: { name: string; path: string }) {
  const trail = [
    ["Home", "/"],
    ...(path.startsWith("/journal/") ? [["Journal", "/journal"]] : []),
    [name, path],
  ];
  return (
    <>
      <Schema
        items={[
          {
            "@type": "BreadcrumbList",
            itemListElement: trail.map(([name, url], i) => ({
              "@type": "ListItem",
              position: i + 1,
              name,
              item: site.url + url,
            })),
          },
        ]}
      />
      <nav className="crumb" aria-label="Breadcrumb">
        {trail.map(([label, url]) =>
          url === path ? (
            <span key={url} aria-current="page">
              {label}
            </span>
          ) : (
            <Link key={url} href={url}>
              {label}
            </Link>
          ),
        )}
      </nav>
    </>
  );
}
