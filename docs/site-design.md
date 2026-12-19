# Website layout

The December 20 rollback restores the December 11 homepage and the original navigation and article styling from Git commit `09b78d7`. The deployed redesign is preserved on `archive/redesign-2026-12-19` at `521a4aa`. To restore that UI later, revert the rollback commit and check for intervening content changes.

Use the current `blog.html` and a published article as templates. Keep the static header and footer, the responsive navigation and the versioned references to `style.css` and `smart-download.js`. Nested pages use the parent directory for shared files. The mobile download button routes to the appropriate store. Desktop visitors can choose a store at `download.html`.

Do not load the archived redesign's runtime header replacement or theme stylesheets. Retain the guide download contrast rules, mobile About layout and both store destinations. The two additional pages keep their own product and demo styles. Keep article dates, authors, content, schema and links intact when changing the layout.
