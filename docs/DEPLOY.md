# Deployment — Cloudflare static assets

The production destination is `https://sintara-studios.com`. The website is static and uses the GitHub-connected Cloudflare build/deployment flow. Its published pages use extensionless URLs on the custom domain, with HTML source files in the repository. The build must include the complete `assets/`, `css/` and `js/` directories so project screenshots, MP4, and gallery functionality are deployed.

## Build contract

The following reproduces the published static bundle and generates the Workers static-assets configuration. It is a documentation example, not a change to the Cloudflare account's dashboard settings.

```bash
rm -rf dist
mkdir -p dist
cp -R index.html studio.html projects.html rango-b.html sitemap.xml robots.txt assets css js dist/
printf '%s\n' '{"name":"sintara-studios-web","compatibility_date":"2026-12-26","assets":{"directory":"./dist"}}' > wrangler.json
```

Use the existing configured Cloudflare deployment command. Do not change DNS, TLS or the domain solely to deploy a content update.

## Deployment checks

- Open the home page, Studio, Projects and Rango B over HTTPS.
- Confirm `/projects#gym-omar` and `/projects#sintara-website` open the appropriate case studies.
- Confirm gallery images and the MP4 are available; check the mobile layout.
- Preserve existing service prices, catalog links, sitemap, robots.txt and contact links.
- Check the Cloudflare deployment dashboard if the domain is still serving an older revision.

The existing legacy GitHub Pages files (`CNAME`, `.nojekyll`) are retained; they are not evidence that production is served from GitHub Pages.
