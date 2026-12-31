# Sintara Studios Web

Independent responsive website for [sintara-studios.com](https://sintara-studios.com/), representing Studio (original products and games) and Projects (technical services and developed software).

## Live areas

- [Home](https://sintara-studios.com/) — Sun / Black Hole portal
- [Studio](https://sintara-studios.com/studio) — original products and games
- [Projects](https://sintara-studios.com/projects) — Rango B, Rango A in development, and developed projects
- [Rango B](https://sintara-studios.com/rango-b) — five published fixed-price services and eight technical demonstrations
- [GYM Omar case study](https://sintara-studios.com/projects#gym-omar) — recorded actual PWA execution, six read-only screen views, network-offline verification
- [Sintara Studios case study](https://sintara-studios.com/projects#sintara-website) — actual desktop/mobile screenshots and implementation details

## Stack

Semantic HTML, CSS, and vanilla JavaScript, without a framework or application server runtime. GitHub-connected Cloudflare static assets, HTTPS and custom domain. Sitemap and robots.txt support discovery; they do not guarantee indexing.

## Preview and verification

From the repository root:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/projects.html`. See [deployment documentation](docs/DEPLOY.md), [portfolio evidence](docs/PORTFOLIO.md), [brand](docs/BRAND.md) and [design direction](docs/DESIGN.md).

With Node.js, Playwright and Chromium installed, run `node tools/verify-portfolio.cjs` to verify ordering, pricing, anchors, gallery navigation, video metadata and responsive layout at 360, 390, 768 and 1440 px.

## Scope and data

The portfolio shows independent work and real demonstrations, not client contracts or endorsements. Images and video are actual captures; the GYM Omar walkthrough is read-only and does not publish the original app, account data or training records. Keep API keys, passwords, CRM data, customer data and private contact lists out of this repository.

### Cuaderno CMS portfolio

The Projects page now includes [Cuaderno CMS](projects.html#cms-01), an independent local demonstration with five actual screenshots and an annotated screenshot walkthrough. See [portfolio scope and evidence](docs/PORTFOLIO.md). The five Rango B services remain unchanged.
