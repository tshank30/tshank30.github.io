# Website analytics and store-link measurement

GA4 web stream: `G-YTQ00D8BE2`. This is separate from mobile-app Firebase analytics.

`smart-download.js` loads the shared `analytics.js` on all content pages, including future articles using the existing template. `download.html` loads it directly. No Google tag is requested before the visitor accepts analytics. Their choice persists in local storage; the footer's Analytics preferences button allows changes. Declining/withdrawing disables collection and expires GA cookies. Ad personalization and Google signals are disabled in the site configuration.

## Measurement

| Event | Trigger | Parameters |
|---|---|---|
| `page_view` | GA4 configuration after acceptance on a page | GA4 standard page/referrer/session information |
| `store_link_click` | A normal or middle click on a Fast Cleaner store link | `store`, `cta_location`, `page_path`, `page_location`, `link_url`, `link_domain` |

`store` is `app_store` or `google_play`. `cta_location` is the enclosing section ID, or header/footer/content. Event delegation handles nested icons/text, platform-swapped buttons, and dynamically inserted store buttons. Only this product's Apple app ID / Google Play package match. Links remain usable when analytics is declined, blocked, or unavailable. Automatic redirects on the download landing page are not clicks and do not emit this event.

GA4 enhanced measurement may separately generate its standard outbound `click` event. Use only `store_link_click` for this conversion report; do not sum both events. A store click indicates interest, not an install. Counts only represent consenting visitors whose browser permits analytics. Website GA4 does not retroactively recover historical clicks.

## Finish setup in GA4

1. In the website stream, confirm the stream URL is `https://fastcleaner.in`.
2. In Admin → Custom definitions, create event-scoped dimensions for `store`, `cta_location`, and `page_path` (display names: Store, CTA location, Article path). Registering these enables custom-parameter breakdowns in reports after processing.
3. Once received, mark `store_link_click` as a key event. Do not mark all outbound `click` events as store conversions.
4. In Explore, use Article path as rows, Store as columns, Event count as values, and filter Event name exactly `store_link_click`. Filter Session default channel group to Organic Search for SEO-originated traffic. A separate report of article sessions provides the denominator; event count per session can exceed 100% if visitors click repeatedly.

## Verify after deployment

1. Connect the live page through https://tagassistant.google.com/ to enable debug testing. Use a browser without an analytics blocker.
2. Open a blog article, allow analytics, and click its App Store button once. Use a desktop to test both stores; mobile routing exposes the matching platform.
3. Open GA4 → Admin → DebugView. Confirm one `store_link_click` with the correct `store`, `page_path`, and `link_url`, as well as page-view collection. Realtime provides an additional receipt check. The debug-mode connection, consent and any data filters affect visibility.
4. Repeat with Google Play and a different article. Confirm the article path changes.
5. Choose No thanks through Analytics preferences, then click again. There should be no new analytics collection for that click. Reload and confirm the choice persists.

The code/browser checks verify event generation, not receipt in the user's GA4 property. Receiving live events and administrative configuration require access to GA4. Never report confirmed GA4 receipt based only on dataLayer or network requests.

## Validation performed December 12, 2026

Headless Chrome checks passed: no tag before consent; decline survives navigation; acceptance initializes one tag/configuration; nested-link clicks count once; middle clicks count; correct page/store; other apps and spoofed hosts ignored; repeated acceptance does not duplicate initialization; withdrawal stops events; 360px layout fits; standalone download page initializes. Google requests were blocked during tests to keep test data out of the property. JavaScript syntax and git whitespace checks also passed.
