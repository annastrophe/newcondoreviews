# newcondoreviews.com

Static site (Astro) deployed to GitHub Pages on every push to `main`.

## Publishing an article

1. Add a Markdown file in `src/content/articles/`, named `<project-id>-<stage-name>.md`.
2. Front matter:

```yaml
---
title: "..."
description: "One-sentence summary (used in search results)"
project: wynwood-grand        # filename of the project in src/content/projects/
stage: 4                      # 1 land sale · 2 confirmed details · 3 review & preview · 4 launch-day results
date: 2027-01-17
faq:                          # optional, becomes FAQ schema for Google/AI answers
  - q: How many units sold on launch day?
    a: ...
sources:
  - title: "..."
    url: https://...
---
```

3. In the project file (`src/content/projects/<id>.md`), bump `stage:` and `status:` and update `updated:`.
4. Commit and push. The site rebuilds in about a minute.

## Adding a project

Copy an existing file in `src/content/projects/` and edit the fields. The file name becomes the URL: `/projects/<file-name>/`.

## Settings

`src/config.ts` holds the enquiry email, the CEA disclosure details shown on forms and in the footer, and the site name.

Forms post to FormSubmit.co. The first submission sends an activation email to `FORM_EMAIL`; click it once.

## Local preview

```
npm install
npm run dev
```

## Developer images (renders, site plans, floor plans)

1. Put the files in `public/projects/<project-id>/` (e.g. `public/projects/wynwood-grand/facade.jpg`). Use JPG/WebP, under 400 KB each.
2. List them in that project's front matter:

```yaml
images:
  - { src: "/projects/wynwood-grand/facade.jpg", alt: "Wynwood Grand artist's impression", credit: "Artist's impression, CDL" }
  - { src: "/projects/wynwood-grand/site-plan.jpg", alt: "Wynwood Grand site plan", credit: "CDL" }
```

They show on the project page and on stage 2 and 3 articles. Only use images you have permission to use (e.g. the developer's marketing kit).

## Infographics

Charts are generated from these project fields: `bidList`, `bidNote`, `comparables`, `estimate`, `unitMix`. Edit the numbers and the charts update.

## Review sections: Quality, Location, Exit strategy

Each project file can carry `quality`, `location` and `exit` blocks (see `src/content.config.ts`). They render on the project page, on stage 2 articles (quality + location) and on stage 3 reviews (all three).

- `quality`: summary, `team` (developer / architect / contractor, mark unconfirmed ones `note: reported`), `track` (past projects with a one-line outcome)
- `location`: summary, `schools` (level Primary/Secondary/JC/International + distance), `transport`, `amenities`, `upcoming` (transformations with timing)
- `exit`: summary, `pools` (who buys/rents later, depth Deep/Moderate/Thin, why), `risks`

## Preview status, price comparison, affordability, stack guide

- `preview`: `status` tbc | target | confirmed, plus `start`, `end`, `booking` dates, `soldOut: true` (+ `soldOutDate`) when fully sold, and a short `note`. The badge works out "on now" and "ended" from today's date (browser + a daily 00:05 SGT rebuild).
- `priceCompare`: list of `{ name, psf, kind: New launch | Resale condo | Resale EC, note }`, plus `priceCompareSource`. Our `estimate` appears as the highlighted bar until the official price list is out — then replace `estimate` with the actual average.
- `typicalSizes`: `{ type, sqft }` per bedroom type. Used by the affordability calculator. Replace with actual sizes when floor plans are out.
- `stacks`: `{ stack, facing, good, watch }` from the site plan; `stacksNote` shows until then.
