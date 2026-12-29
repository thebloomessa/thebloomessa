import { armIntro } from "@/components/portal/config";
import type { Metadata } from "next";
import Link from "next/link";
import { site, navigation, legal } from "@/content/site";
import { Brand, Chat, Call, Instagram, CTA, Spark } from "@/components/ornaments";
import { Header, Analytics } from "@/components/chrome";
import { Schema, entities } from "@/lib/seo";

import "./globals.css";
export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" id="top" data-scroll-behavior="smooth">
      <head>
        <script dangerouslySetInnerHTML={{ __html: armIntro }} />
      </head>
      <body>
        <a className="skip" href="#content">
          Skip to content
        </a>
        <Header />
        <Schema items={entities} />
        <main id="content" tabIndex={-1}>
          {children}
        </main>
        <footer>
          <div className="wrap">
            <div className="footer-grid">
              <div>
                <Brand />
                <p>
                  A little space for reflection,
                  <br />
                  connection and becoming.
                </p>
                <CTA href="/contact" className="inline-link">
                  Book a Session
                </CTA>
              </div>
              <nav aria-label="Explore">
                {navigation.map(([name, url]) => (
                  <Link key={url} href={url}>
                    {name}
                  </Link>
                ))}
              </nav>
              <div className="socials">
                <Call />
                <Chat className="inline-link">WhatsApp</Chat>
                <Instagram>{site.handle}</Instagram>
              </div>
              <a href="#top" className="top-link">
                <Spark /> Back to top
              </a>
            </div>
            <p className="notice">{site.disclaimer}</p>
            <div className="credits">
              <span>
                © {new Date().getFullYear()} {site.name}
              </span>
              {legal.map(([name, url]) => (
                <Link href={url} key={url}>
                  {name}
                </Link>
              ))}
              <Analytics enabled={Boolean(process.env.NEXT_PUBLIC_GA_ID && process.env.GA_API_SECRET)} />
              <a href={site.credit} rel="noopener noreferrer" target="_blank">
                Designed and developed by IgniteX Solution
              </a>
            </div>
          </div>
        </footer>
        <Chat className="float">
          <span>Chat with Kanchan</span>
        </Chat>
      </body>
    </html>
  );
}
