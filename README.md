# dakshagrawalx.com

Source for [dakshagrawalx.com](https://dakshagrawalx.com), the personal site and portfolio of Daksh Agrawal, an AI and data engineer based in Melbourne and Udaipur.

It is a static [Astro](https://astro.build) site styled with Tailwind CSS, with a few React components (shadcn/ui), deployed to Cloudflare Workers.

## Pages

| Route | Source | What it is |
| --- | --- | --- |
| `/` | `src/pages/index.astro` | Home: hero, core skills, work experience, projects, education, books, referrals, gallery preview, writing, tech stack tier list, a playlist, and contact links |
| `/tech-stack` | `astro.config.mjs` | Redirects to the tier list on the home page (`src/components/tech-stack.astro`) |
| `/gallery` | `src/pages/gallery.astro` | Photo gallery built from the `gallery` collection |
| `/blog` and `/blog/<slug>` | `src/pages/blog/` | Posts from the `blog` collection |
| `/sitemap.xml` | `src/pages/sitemap.xml.ts` | Generated sitemap |

## Getting started

You need Node 20 (see `.node-version`) and pnpm.

```sh
pnpm install
pnpm dev        # dev server at http://localhost:4321
pnpm build      # type-checks with astro check, then builds to dist/
pnpm preview    # serves the built site locally
```

`pnpm check` runs Biome and applies its fixes, including unsafe ones, so review the diff afterwards.

## Content

Blog posts and gallery entries are Markdown files in `src/content/`, validated by the schemas in `src/content/config.ts`. Setting `draft: true` hides an entry.

A blog post (`src/content/blog/<slug>.md`):

```md
---
title: "Post title"
description: "One-line summary"
pubDate: 2025-12-07
updatedDate: 2025-12-07   # optional
heroImage: "/images/blog/cover.png"   # optional
tags: ["data", "careers"]   # optional
draft: false
---
```

A gallery entry (`src/content/gallery/<slug>.md`):

```md
---
caption: "Capstone Project Team"
date: 2024-10-17
image: "/images/gallery/capstone.jpeg"
alt: "Capstone Project Team"   # optional
draft: false
---
```

Most homepage content (work experience, projects, books, referrals) is written directly in `src/pages/index.astro`. Images live under `public/images/`, and the resumes are linked from `public/`.

### Background sketches

The faint pencil drawings behind the homepage are in `public/images/graphite/`. Each one keeps its original `.jpg`/`.jpeg` next to the `.webp` the page actually uses. The `.webp` is made by turning the original greyscale and making its white paper transparent, so it sits cleanly on the ivory background.

## SEO

`src/lib/seo.ts` holds the site URL, title defaults and the JSON-LD `Person` and `WebSite` data shared by every page. Pages pass their own title, description and extra structured data to the layout in `src/layouts/main.astro`.

## GitHub activity heatmap

The Core Skills section (`src/components/core-skills.astro`) shows a GitHub contribution heatmap. It is read from GitHub's public contributions page at build time, so it is only as fresh as the last build. If GitHub cannot be reached, the build still succeeds and the section shows a plain link instead.

## Deployment

The live site is a Cloudflare Worker that serves the static `dist/` folder (`wrangler.jsonc`). Cloudflare Workers Builds rebuilds and deploys it on every push to `main`.

`.github/workflows/daily-rebuild.yml` calls a Workers Builds deploy hook once a day at 18:17 UTC so the heatmap stays current. It needs the `CLOUDFLARE_DEPLOY_HOOK_URL` repository secret. It can also be run by hand from the Actions tab.

The repository also contains two GitHub Pages workflows (`astro.yml` and `deploy.yml`) that run on pushes to `main`. They are separate from the Cloudflare deployment.

### Optional environment variables

| Variable | Effect |
| --- | --- |
| `HEADER_INJECT` | Raw HTML inserted at the end of `<head>`, for example an analytics snippet |
| `FOOTER_INJECT` | Raw HTML inserted at the end of `<body>` |

## Credits

Started from [astro-aria](https://github.com/ccbikai/astro-aria), an Astro port of [aria](https://github.com/static-templates/aria), and since rebuilt. Licensed under Apache 2.0; see [LICENSE](LICENSE).
