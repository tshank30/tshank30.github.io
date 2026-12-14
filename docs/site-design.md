# Shared website design

The homepage is the visual reference: soft lilac and mint gradients, plum text, rounded controls, a transparent sticky header, and a four-column gradient footer. It keeps its own hero composition and motion stylesheet.

`assets/site-theme.css` brings that identity to the other published pages without replacing their article, feature, or interactive layouts. Each page has `site-unified` plus a page-type class: `site-article`, `site-feature`, `site-blog`, `site-about`, `site-legal`, `site-download`, `site-how`, or `site-products`.

Published HTML includes the shared navigation/footer and a final stylesheet link in the head. Relative links must resolve from root and nested blog pages. The mobile navigation is a labeled checkbox and remains usable without JavaScript. Standard destinations are homepage features, How It Works, Blog, homepage FAQ, and Other Products.

`smart-download.js` also loads `assets/site-shell.js`. This upgrades legacy scheduled templates at runtime: it adds the page-type class and stylesheet, replaces old site navigation/footer, and preserves an existing analytics-preferences button. The homepage is excluded so its existing design stays intact. This fallback lets queued articles inherit the design without publishing them early. For new articles, include the shared chrome and stylesheet statically as well. `download.html` includes the static design directly and retains its existing automatic store routing.

Use restrained gradients in page introductions, cards and callouts; keep long article paragraphs on a calm background. Preserve article headings, authors, dates, sources, schema, anchors, checklists and native details controls. Keep CTA text readable on both dark and light backgrounds. Shared motion honors reduced-motion preferences.

Validation for this rollout: all 32 published pages were checked at 1440, 768, 390 and 320 pixels (128 combinations), including overflow, header/footer uniqueness, mobile menus and analytics preferences. Article schema and local links/assets were checked; representative screenshots were reviewed. Legacy-template upgrading and the four How It Works demo workflows were rechecked independently.
