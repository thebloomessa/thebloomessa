# The Bloomessa

An independent Next.js App Router site for Kanchan, built in the thebloomessa repository on main. The website runs locally without external credentials. No live booking, payments or social media scraping are involved.

## Local preview

Use Node 24 and npm, as tested. From the repository root, run the following.

```sh
npm ci
npm run dev
```

Open [the local development site](http://localhost:3000). For a production preview, run the checks below and open [port 3200](http://localhost:3200). Stop any existing preview on that port before starting another one.

```sh
npm run lint
npm run build
npm run typecheck
npm run start -- --port 3200
```

## Pages and search

- `/` opens on a moonlit sea. Scroll or choose Draw a Card. The underwater garden leads to the founder, offerings, journal, questions and a sunrise invitation.
- `/about` introduces Kanchan. `/offerings` explains the four ways to work together. `/contact` prepares an enquiry for a selected offering.
- `/journal` lists three letters. The article slugs are `learning-to-trust-yourself-again`, `your-first-tarot-reading` and `a-letter-to-my-younger-self` below that route.
- `/privacy-policy`, `/terms` and `/disclaimer` are editable drafts. Unknown pages have a custom 404.
- Pages have server-rendered copy, dedicated titles, descriptions, canonical links, Open Graph and social metadata. Inner pages carry breadcrumbs. The shared graph describes the organization, founder and website. The offerings and journal pages add Services and BlogPosting respectively. Check `/sitemap.xml` and `/robots.txt` after deployment. The intended domain is https://thebloomessa.com.

## The Beginning

The first direct visit to the homepage opens with card 00, The Beginning. The inscription reads “Every journey begins within.” The card belongs to the opening sequence and stays separate from the nine reflections. The film is silent. Use Skip intro, Escape, Enter or Space to go directly to the homepage.

In development, [replay the introduction](http://localhost:3000/?intro=1) or inspect a moment with [the card face](http://localhost:3000/?intro=frame-4.29). These controls are disabled in production. The development numbers are positions on the master animation before playback speed is applied. The safety timeout remains active during previews.

| Moment | Timeline position |
| --- | ---: |
| Drop | 0.48 |
| Ripple | 1.18 |
| Seal | 1.87 |
| Flower | 2.42 |
| Engraving | 3.32 |
| Card 00 | 4.29 |
| Moving through the card | 5.66 |
| Homepage | 6.94 |

Timing, the session key and the enable switch live in `src/components/portal/config.ts`. The film runs for 5 seconds on larger screens and 3.5 seconds below 760 CSS pixels. It bypasses direct inner pages, hash links, history traversal, return visits in the same tab, unavailable storage, reduced motion, data saver and reported 2G connections. The document releases the intro after 6.9 seconds even if the animation fails to start.

The flower, drop and gold seal use layered SVG. GSAP drives the sequence and the card's perspective. The same hero surface animates the water inside the card, expands to the full viewport and brings up the spread on scroll. Without WebGL, the responsive ocean image, moving frame and SVG remain available.

## The ocean and the cards

The local picture element chooses between two ocean compositions. The scene loads after the poster. GSAP ScrollTrigger maps native scroll progress to the camera movement, underwater silhouettes, staggered lift and final fan. The Three.js canvas uses React Three Fiber, rounded meshes and custom shaders for surface distortion, foil, droplets, light and reflections. The ripples and reflections are artistic approximations. The render loop pauses offscreen and when the document is hidden.

Each visible card has a keyboard-accessible button positioned with the same geometry as the rendered object. The draw picks a local reflection at random and avoids an immediate repeat. A native dialog contains a separate perspective flip. The story download uses local fonts and art and produces a 1080 × 1920 PNG in the browser. No card choice is submitted.

A CSS deck remains available without WebGL. Lower-capability devices can stay on this path. The motion button remembers the visitor’s choice, otherwise the OS preference applies. Paused mode provides separate, static hero and deck panels. The introduction respects both settings.

## Art inventory

- `public/art/ocean.webp`, `mobile.webp`, `depths.webp` and `sunrise.webp` form the journey from night to day.
- `public/art/back.webp` is the engraved lunar lotus back. Nine separate images under `public/cards` depict Moon, Star, Bloom, Ocean, Lighthouse, Pearl, Garden, Dawn and Butterfly.
- `public/art/deck.webp`, `compass.webp`, `lotus.webp` and `lantern.webp` illustrate the offerings and journal. The interactive round illustration uses perspective and fades over layered artwork. The illustration is two-dimensional.
- The illustrations were generated for this site and compressed as WebP. `public/mark.svg` combines a lotus, crescent, star and wave. The horizontal lockup is the Brand component. The app includes SVG and PNG icons, an Apple icon, an animated SVG bloom and a 1200 × 630 social preview at `public/social.jpg`.
- Kanchan’s archway is symbolic. Supply one approved, high-resolution vertical portrait to replace it in the Founder component in `src/components/Editorial.tsx`. Update the alt text with the new photo. No screenshots or generated likeness are presented as her photograph.

## Configuration

Copy `.env.example` to `.env.local` for local testing. Enter the corresponding values in Vercel project settings for each environment. Rebuild after changing settings. Keep credentials outside version control.

| Variable | Use |
| --- | --- |
| NEXT_PUBLIC_WHATSAPP_NUMBER | Defaults to 918851484949, using India’s country code. Digits only. Set explicitly to an empty string to turn off WhatsApp. The call link is in the site configuration. |
| RESEND_API_KEY | Server-side key for optional email delivery. |
| CONTACT_FROM | Sender on a domain verified with Resend. |
| CONTACT_TO | Private enquiry inbox. |
| NEXT_PUBLIC_GA_ID | Optional GA4 measurement ID. |
| GA_API_SECRET | Server-side Measurement Protocol secret for the same stream. Both analytics settings must be present at build time. |
| GOOGLE_SITE_VERIFICATION | Optional Search Console HTML verification value. |

With email unset, visitors can prepare a WhatsApp draft, open it, review it and send it themselves. If WhatsApp is disabled, Instagram and the telephone link remain. With email configured, the server validates the form, checks a honeypot, limits requests and checks the email provider response before showing success. Rate limits are per process and reset on cold starts. Use shared rate limiting before relying on this at scale. Verify end-to-end delivery to the intended inbox before launch.

Analytics is opt-in and currently disabled. If configured, the server forwards allowlisted event names and paths plus a temporary ID after consent. Link destinations, phone numbers, card names and form values are excluded. Visitors can revisit consent in the footer. Test the live integration with the owner’s stream before relying on reports.

## Editing

- Use `src/content/site.ts` for the phone, social profile, navigation, FAQ, default message, agency credit, domain and brand copy.
- Edit `src/content/services.ts` for the offering title, slug, artwork, description, session format, inclusion and expectation text. Optional price, duration, booking, cancellation and availability fields replace the enquiry language. Keep the tarot anchor or update the links that target it.
- Add entries to `src/content/articles.ts` with a unique slug, approved publication date, category, cover, alt text, short summary and sections. An empty section heading starts another paragraph. Add a matching WebP to `public/art`. Put newest articles first. The homepage shows the first three. Rebuild to produce the article, metadata, structured data and sitemap entry.
- Card messages live in `src/content/cards.ts`. Keep slugs matched to the face files. The animation and save logic are in `src/components/ocean`.

## Before publishing

Confirm that +91 88514 84949 accepts WhatsApp enquiries. Review Kanchan’s first-person copy, articles, bylines, dates, policies and the scope of each service, particularly mentorship and spiritual self-exploration. No historical Instagram prices, guarantees, testimonials or professional credentials were published. Confirm fees, timings and cancellation terms before displaying them. Check the live links, the form and downloads on a physical iPhone, an Android device and inside Instagram.

## Vercel

When publication is approved, put the reviewed main branch in the intended Git repository. Import it into Vercel with the Next.js preset and the repository root as the app directory. Set the chosen environment values and generate a preview. Check the 11 pages, cards, redirects, enquiry path, social image, sitemap and robots. Connect the approved domain, apply the DNS records shown by Vercel and promote the reviewed preview. Verify ownership in Search Console and submit the sitemap. No remote push or deployment was performed here.
