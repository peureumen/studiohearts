# Carmen · Minecraft mods

The source for Carmen's GitHub Pages site: free Fabric mods for Minecraft 26.3.

It's plain HTML, CSS and JavaScript. There is no build step, so pushing to the branch GitHub Pages serves is all it takes.

## Add or change a mod

Everything about a mod lives in **`mods.js`**.

1. Add an entry to the `githubMods` list (the field list is at the top of the file).
2. Copy any folder in `mods/` (for example `mods/audify`), rename it to the new `slug`, and in its `index.html` change `data-mod="…"`, the `<title>` and the description.

The download button always finds the newest `.jar` on the mod's GitHub release, and the card shows the total download count.

Leave `about`, `features` and `screenshots` out and the page simply shows Install, Requirements and Help. Fill them in and those sections appear on their own.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `mods/<slug>/index.html` | One small shell per mod; the content is drawn from `mods.js` |
| `mods.js` | Mod list and site links (edit this) |
| `scripts.js` | Shared header and footer, theme toggle, cards, download buttons |
| `styles.css` | All styling. Colors are the variables at the top |
| `fonts/` | Pixelify Sans and Figtree, self-hosted (both SIL OFL) |
| `og-image.png` | Preview image for Discord, Twitter and similar links |

## One thing to check

`index.html` has an `og:image` address (`https://peureumen.github.io/studiohearts/og-image.png`). Link previews only work with a full address, so change it if your site lives somewhere else.
