# v2 draft

Redesign of kerxiangteh.com, kept here until it replaces the current site. Everything the new pages need lives in this folder, so promoting it means moving the folder's contents to the root.

| File | Purpose |
|---|---|
| `index.html`, `styles.css`, `site.js` | Portfolio page. Dark theme by default, with a light/dark toggle that remembers the choice. |
| `Ker_Xiang_Teh_Resume.html`, `resume.css`, `resume.js` | One-page print resume. |
| `fonts/` | Self-hosted Archivo and JetBrains Mono (SIL OFL 1.1, see `fonts/README.txt`). |
| `images/` | WebP headshots sized for the page. |
| `og-image.jpg` | 1200x630 link preview card for LinkedIn, Slack, Teams and email. |
| `.well-known/security.txt` | Security contact (RFC 9116). |
| `_headers` | Security headers and caching for Cloudflare Pages. |
| `robots.txt`, `sitemap.xml` | Search engine files. |

There are no inline scripts or styles and no third-party requests, so both pages run under a Content-Security-Policy of `default-src 'self'`, plus Cloudflare Web Analytics.

## Promoting v2 to the main site

1. Move everything in `v2/` except this README to the repo root, replacing `index.html` and `Ker_Xiang_Teh_Resume.html`. Keep `CNAME`. `assets/images/profile_headshot.jpg` is then unused.
2. Remove the `<meta name="robots" content="noindex">` line from both pages.
3. In `index.html`, change the `/v2/` URLs (canonical, `og:url`, `og:image`, and the search markup `image`) to the root.
4. Choose how the headers are served:
   - **Cloudflare Pages:** `_headers` works as is. Point the custom domain at the Pages project.
   - **GitHub Pages:** `_headers` is ignored. Add an empty `.nojekyll` file at the root so `.well-known/` is published, then set the same headers with Cloudflare Transform Rules, and turn on HSTS under SSL/TLS, Edge Certificates.
5. Fold anything still useful from this README into the root README.
6. After deploying, check the browser console on both pages for CSP errors, especially from the Cloudflare analytics script, and check the preview card with LinkedIn's Post Inspector.
