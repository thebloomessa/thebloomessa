# The Bloomessa review

## Local production build

The Next.js build completed, including 20 generated entries with framework assets and metadata. ESLint and TypeScript completed with no errors or warnings. The lint toolchain uses ESLint 9 to satisfy the React plugin’s peer range. npm marks that major version as deprecated. The installed React Three Fiber library also emits a Three.Clock deprecation warning in development.

## Card 00 verification

Chromium at 1280 × 800 and 390 × 844 and WebKit at 390 × 844 completed the introduction, opened each of the three readings, navigated to Offerings and returned. Neither returning nor refreshing replayed the intro. The production build ignored the development replay parameter. The final test runs reported no application or hydration errors. Each animated homepage had one live ocean canvas after the film, no intro artwork left in the DOM and no blocked controls. Focus returned to the main content. The intro uses no separate WebGL context. These checks do not constitute a long-running heap or device GPU test.

The development preview was checked at nine interruption points. Tests included click, touch, Escape, Enter, Space, changing the viewport and enabling reduced motion. Checks also covered the poster path, blocked storage, saved data mode, no JavaScript, direct journal and contact loads, anchors and a simulated failure to load the application scripts. The 6.9-second timeout released the page in that failure case. WhatsApp and Instagram link destinations were inspected without sending messages. The homepage retained one H1 and parseable structured data.

The final responsive preload was checked in a production phone viewport. Both development replays completed the handoff on Escape. The key frames were visually reviewed on desktop and mobile.

## Earlier site-wide checks

Chromium verified all 11 public URLs at widths of 320, 360, 375, 390, 414, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels, including width overflow checks in reduced motion. Each route returned HTTP 200, had a single H1 and a matching canonical URL, and its JSON-LD parsed. The sitemap, robots file and social preview responded successfully. Unknown URLs at the root and below the journal returned 404.

The full WebGL journey was exercised on a 1440 × 900 desktop viewport and a 390 × 844 touch viewport in Chromium. Tests covered drawing each position, reversing the scroll, using the keyboard, dismissing a reading and returning to the spread, saving a PNG, changing offerings, opening the FAQ, using the mobile menu and navigating back. No console errors, hydration errors or broken loaded images were observed in this pass. There were also separate tests with WebGL disabled, the motion preference toggled and each of the nine reflections shown at 320 × 568.

Playwright WebKit in an iPhone 13 profile opened the enhanced deck, drew a card, downloaded a valid 1080 × 1920 PNG and navigated via the mobile menu. WebKit’s static panels were also exercised at widths 320, 414, 768, 844, 1024 and 1920. Browser emulation does not measure physical mobile GPU speed, Instagram’s in-app browser or the exact file-saving interface on real phones.

Service links were checked for their destination number and decoded offering text. The contact form rejected incomplete input, preserved offering selection and prepared a WhatsApp message containing the sample text. Invalid and honeypot requests returned 400. A valid request without email credentials returned 503. No messages went to the client, and no live email provider or analytics credentials were used.

## Lighthouse with the introduction

Lighthouse 13.8.0 audited the homepage on localhost with a production build, headless Chrome and the GPU disabled. No analytics or external services were active. The measurements describe the initial page load under those lab settings. The separately tested WebGL sequence, real devices, live hosting and field interaction latency are outside this audit.

| Result | Mobile | Desktop |
| --- | ---: | ---: |
| Performance | 88 | 100 |
| Accessibility | 100 | 100 |
| Best practices | 100 | 100 |
| SEO | 100 | 100 |
| Largest contentful paint | 3.8 s | 0.8 s |
| Cumulative layout shift | 0 | 0 |
| Total blocking time | 120 ms | 0 ms |
| Time to interactive | 4.9 s | 1.1 s |

The audit still identified potential reductions in image transfer and unused JavaScript. Scores can change with network speed, device, hosting and enabled integrations. Automated accessibility checks cover only a subset of accessibility requirements. The mobile audit still has room for improvement in loading the largest visible image.
