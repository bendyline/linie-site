# Working on the Linie website

Guidance for people and coding agents. This repository is the website for
[Linie](https://github.com/bendyline/linie). GitHub Pages serves it as it is: there is no build step, and the
[workflow](.github/workflows/pages.yml) publishes every push to `main`.

## What is generated and what is designed

| Path | What it is | How it changes |
| --- | --- | --- |
| `docs/` | The guide, the design documents and the decision records | **Generated. Never edit by hand.** Run `pnpm site:docs` in the Linie repository. It replaces the whole folder. |
| `assets/screenshots/` | Pictures of the app | Run `pnpm build` and then `pnpm site:screenshots` in the Linie repository. |
| `index.html` | The home page | Designed. Edit it here. |
| `templates/doc.html` | The frame around every page in `docs/` | Designed. Edit it here, then run `pnpm site:docs` again. |
| `assets/site.css` | All styles, for the home page and the docs | Designed. Edit it here. |
| `assets/fonts/`, `assets/icon.svg` | Hanken Grotesk and the app icon | Copies from the Linie repository. Keep the font's license beside it. |

The header and footer are written twice, in `index.html` and in `templates/doc.html`. Change them together.

`templates/doc.html` is a squisq page template. Its unnamed `<slot>` gets the page, and `<slot name="title">` the title.
Links in it are relative to `templates/`, and are rewritten for each page. A link in the site bar with
`data-nav="guide"`, `"design"` or `"decisions"` is marked as the current one on the pages of that part.

## Look at it

```sh
npm run preview        # serves this folder on http://localhost:8000 and opens the home page
npm run preview:docs   # the same, and opens the documentation
```

Nothing to install. `PORT=9000 npm start` serves on another port without opening a browser.

## Rules for the content

- **Say only what is true today.** Linie has no release yet. Do not promise dates, features that are not built, or
  installers. The [roadmap](https://github.com/bendyline/linie/blob/main/docs/roadmap.md) says what is built.
- **Check every claim against the Linie repository**: its README, `docs/`, and the help articles in
  `packages/desktop/help/content`. Use the words the app uses, such as Checks only, Core, Project and Full.
- **Never say that something is safe.** Linie never does. "Nothing found" is not "safe".
- **Short, plain sentences**, as in Linie's own documents. No hype.
- **Pictures show the real app.** Take them with `pnpm site:screenshots`, never by editing images. The project in them
  is made up, and its packages are in the `@harbor-demo` scope so that no real package seems to be called malware.
- Pull requests are not accepted for Linie itself. Point people to issues.

## Rules for the look

They come from the app's [style guide](https://github.com/bendyline/linie/blob/main/docs/style-guide.md).

- **Blocky.** No rounded corners anywhere: buttons, boxes, pictures, labels.
- **Flat, with thin lines.** A line of one pixel separates things.
- **Stone and water.** Use the tokens at the top of `assets/site.css`. Every color has a light and a dark value, through
  `light-dark()`. Check both.
- **Red and amber only ever mean a problem**, and **nothing is green**.
- **Hanken Grotesk** for text, the system's monospace font for code.
- **The wall** is drawn as in the app: one element per block, `s` smooth (read by a model), `r` rough (read by the
  built-in checks), `p` hollow (not checked yet), `f` failed, `e` and `er` for the ground of packages. Courses alternate,
  and the one at the bottom starts with a half block.
- **Motion shows that work goes on, and nothing else.** The site has none.

## Rules for safety

- **The site loads nothing from other servers.** No fonts, scripts, analytics or images from elsewhere, and no cookies.
  The footer says so, and the content policy in each page's `<head>` enforces it.
- **No scripts, and no inline styles.** The content policy allows only files from this site. Put styles in
  `assets/site.css`.
- Links to other sites are fine.

## Git

Leave changes uncommitted unless you are asked to commit. The owner reviews and pushes.
