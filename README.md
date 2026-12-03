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
