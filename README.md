# kerxiangteh.com

Personal portfolio and resume for Ker Xiang Teh, Application Security Engineer, at <https://kerxiangteh.com>.

## Structure

| File | Purpose |
|---|---|
| `index.html`, `styles.css`, `site.js` | Portfolio page. Dark theme by default, with a light/dark toggle that remembers the choice. |
| `Ker_Xiang_Teh_Resume.html`, `resume.css`, `resume.js` | One-page print resume. Open it and use Print, then Save as PDF. |
| `fonts/` | Self-hosted Archivo and JetBrains Mono (SIL OFL 1.1, see `fonts/README.txt`). |
| `images/` | WebP headshots sized for the page. |
| `og-image.jpg` | 1200x630 link preview card for LinkedIn, Slack, Teams and email. |
| `.well-known/security.txt` | Security contact (RFC 9116). |
| `_headers` | Security headers and caching, applied by Cloudflare Pages. |
| `robots.txt`, `sitemap.xml` | Search engine files. |
| `CNAME` | Custom domain for GitHub Pages. Delete it once GitHub Pages is turned off. |

There is no build step: plain HTML, CSS, and a small amount of vanilla JavaScript with no third-party requests. There are no inline scripts or styles, so both pages run under a Content-Security-Policy of `default-src 'self'` (plus Cloudflare Web Analytics). The policy is set in a `<meta>` tag in each page and again in `_headers`, which also adds `frame-ancestors` and `upgrade-insecure-requests` (they only work as a header); keep the shared parts in sync.

`legacy/` holds the previous site, the original design mockup and old notes, for reference only. A local `.gitignore` keeps it (and itself) out of Git, so it is never committed or deployed.

## Deployment

Cloudflare Pages builds from this repository: pushes to `main` deploy to production, and other branches get preview URLs on `pages.dev`. There is no build command, and the output directory is the repo root. Make changes on a feature branch, check its preview, and merge through a pull request.

After deploying a change:

- Open the browser console on both pages and check for CSP errors, especially from the Cloudflare analytics script.
- If `og-image.jpg` or the link preview tags changed, refresh the card with LinkedIn's Post Inspector.

## License

All rights reserved. The content is personal; please don't reuse it without permission.
