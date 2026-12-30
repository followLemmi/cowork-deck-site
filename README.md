# coworkdeck.dev

The site for [cowork-deck](https://github.com/followLemmi/cowork-deck) — a
free desktop app that runs many Claude Code and Codex agents from one conversation.

Static, built with [Astro](https://astro.build/), deployed to GitHub Pages on every
push to `main`. No client-side framework and no cookies. Visits are counted by
Cloudflare Web Analytics, which stores nothing on the visitor's machine. The only
other JavaScript is inline: a copy button on commands, and a mark on the Linux
download.

**It describes the version after 0.6.** The gate below refuses to deploy until that
release exists, so `main` can be merged early and will not go live early.

## Running it

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # fetches releases, builds to dist/, then run the SEO gate
npm run preview
```

`npm run build` calls `scripts/fetch-releases.mjs` first, which pulls the
release list from the GitHub API into `src/data/releases.json`. That file is
**committed on purpose**: a build with no network, or against a rate-limited
unauthenticated API, must still produce a site with working download links. The
committed copy is the floor, not the source.

## Where the content lives

Prose lives in the page that shows it. Everything asserted in more than one
place lives in `src/data/`, so a page and the structured data describing that
page cannot disagree:

| File | What it is the single source of |
|---|---|
| `src/data/site.ts` | Origin, name, the one-line description, navigation, the list of guides |
| `src/data/features.ts` | Every feature: heading, `<title>`, description, shot |
| `src/data/faq.ts` | Every question, as prose *and* as `FAQPage` JSON-LD |
| `src/data/schema.ts` | The structured data, built from the ones above |
| `src/data/releases.json` | Generated; the changelog and every download link |

A page whose address changes gets a line under `redirects` in `astro.config.mjs`.

## The SEO gate

`scripts/check-seo.mjs` runs after every build, locally and in CI, and **fails
the deploy** on the mistakes that are invisible in a browser and expensive in a
search result:

- a claim about a version that is not released yet
- a missing `<title>`, meta description or canonical link
- a description over 165 characters, or one that duplicates another page's
- a duplicated `<title>`
- anything other than exactly one `<h1>`
- an `<img>` with no `alt`
- a broken internal link, or a referenced image that is not in `dist/`
- a missing `robots.txt`, `sitemap-index.xml`, `llms.txt`, `rss.xml` or `CNAME`
- any single image over 400 KB

Adding a page means adding it to nothing: the sitemap, the canonical and the
Open Graph tags are derived. What the gate checks is that you did not skip the
two props the layout requires.

## Images

`public/img` has each shot of the app twice, `-light` and `-dark`, and
`src/components/Shot.astro` shows the one of the reader's theme. They are taken of the
app's interface over the invented data it has for development (`npm run dev` there,
`?pool&jira&github`), in a window of 1200 × 800 at twice the size, saved as WebP 1800
pixels wide. The phone is 390 × 844 at three times the size, saved 780 wide.

`node scripts/make-cards.mjs` draws the pictures a shared link is shown with.

## Design

The type, the colours and the glass are the application's own, copied from
`src/next/tokens.css` there. Glass is for what floats, colours other than blue are
states, and both themes follow the reader's system.

## Licence

MIT, matching the application. The screenshots show invented fixture data — see
the application repository's `harness/`.
