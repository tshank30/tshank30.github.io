# Fast Cleaner — Static Landing Page
Single-file static site with assets. Host free on GitHub Pages, Netlify, Vercel, or Cloudflare Pages.


## Deploy
- GitHub Pages: push this folder to a repo and enable Pages.
- Netlify/Vercel: drag-and-drop or import repo, no build step required.

Edit `index.html` (copy changes), update contact email and analytics as needed.


## Custom domain and search indexing
Canonical website: https://fastcleaner.in
The root CNAME file preserves this custom domain for GitHub Pages deployments.
Keep canonical tags, social metadata, structured data, robots.txt, and sitemap.xml
on this domain. Preserve existing page paths when publishing.

After deploying:
- In GitHub Settings > Pages, confirm the custom domain is fastcleaner.in and enable Enforce HTTPS.
- Configure DNS for both fastcleaner.in and www.fastcleaner.in using GitHub Pages documentation; verify www redirects to the canonical domain.
- Verify old GitHub Pages URLs permanently redirect to matching fastcleaner.in paths, including article URLs.
- Verify fastcleaner.in in Google Search Console and submit https://fastcleaner.in/sitemap.xml.
- Inspect the homepage and key articles in Search Console; request indexing and check Google's selected canonical.
- download.html intentionally uses noindex and is omitted from the sitemap.

DNS, HTTPS settings, redirects, and Search Console require verification outside these static files.
