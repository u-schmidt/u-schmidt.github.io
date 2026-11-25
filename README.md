# u-schmidt.github.io

The personal website of Udo Schmidt: projects, notes and a bit about me.
Built with [Astro](https://astro.build) as a static site and published
to GitHub Pages.

## Run it

Needs Node.js 22.23.4 or newer.

```sh
npm install
npm run dev       # http://localhost:4321, drafts included
npm run build     # static site in dist/, drafts left out
npm run preview   # serve dist/
```

## Where things are

| | |
|---|---|
| `src/content/notes/` | notes in Markdown, one file each; the file name is the URL |
| `src/pages/` | pages: home, projects, notes, about, imprint, privacy, RSS |
| `src/data/projects.ts` | the project list on the home and projects pages |
| `src/layouts/`, `src/components/` | the page frame, reading mode, editor box |
| `src/styles/global.css` | all styles; colours follow VS Code Dark+ / Light+ |
| `public/fonts/` | JetBrains Mono, self-hosted (SIL Open Font License) |
| `public/` | favicon, robots.txt, redirects from the old Jekyll URLs |

## Writing a note

Add `src/content/notes/<slug>.md`:

```md
---
title: Why I'm building my own database
description: One or two sentences for the list, RSS and link previews.
summary: Optional. A short "In short" box above the text.
date: 2026-12-01
tags: [rust, databases]
draft: true   # shown in `npm run dev` only; remove to publish
---
```

A note with four or more `##` sections gets a collapsible table of
contents. Code blocks are highlighted at build time; ` ```mermaid ` blocks are
drawn as diagrams in the browser.

## Publishing

`.github/workflows/deploy.yml` builds and deploys on every push to
`master`. GitHub Pages must use **GitHub Actions** as its source
(Settings → Pages).

## Privacy

No cookies, no analytics, no requests to other servers: fonts and
scripts are served from this site. The theme choice (auto, dark, light)
is kept in the visitor's browser only.
