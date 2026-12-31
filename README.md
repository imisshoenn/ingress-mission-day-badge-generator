<p align="center">
  <img src="public/brand/logo-256.webp" width="96" alt="Ingress Mission Day Badge Generator">
</p>

<h1 align="center">Ingress Mission Day Badge Generator</h1>

<p align="center">
  Turn a photo into a 512 × 512 Mission Day badge without uploading the original.
</p>

<p align="center">
  <a href="https://md.ingress.observer/"><img src="https://img.shields.io/website?url=https%3A%2F%2Fmd.ingress.observer%2F&amp;label=site&amp;up_message=live&amp;down_message=offline&amp;style=flat-square" alt="Website status for md.ingress.observer"></a>
  <a href="https://github.com/imisshoenn/ingress-mission-day-badge-generator/releases/latest"><img src="https://img.shields.io/github/v/release/imisshoenn/ingress-mission-day-badge-generator?style=flat-square&amp;label=release" alt="Latest GitHub release"></a>
  <a href="https://github.com/imisshoenn/ingress-mission-day-badge-generator/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/imisshoenn/ingress-mission-day-badge-generator/deploy.yml?branch=master&amp;style=flat-square&amp;label=workflow" alt="GitHub Actions workflow on master"></a>
  <a href="#make-your-first-badge"><img src="https://img.shields.io/badge/output-512%20%C3%97%20512%20PNG-1565c0?style=flat-square" alt="output 512 × 512 PNG"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MITNC--1.0-40754c?style=flat-square" alt="license MITNC-1.0"></a>
</p>

<p align="center">
  <a href="https://imisshoenn.com/projects/ingress-mission-day-badge-generator/#demo">Preview a badge title</a> &nbsp;·&nbsp;
  <a href="https://md.ingress.observer/">Open editor</a> &nbsp;·&nbsp;
  <a href="https://md.ingress.observer/?sample">Try the Beijing sample</a> &nbsp;·&nbsp;
  <a href="#prepare-a-set">Batch export</a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md">Release notes</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/editor-dark.png">
    <img src="docs/screenshots/editor-light.png" width="850" alt="Beijing skyline in the Mission Day badge editor">
  </picture>
</p>

## Make your first badge

1. **Choose a photo.** [Open the Beijing sample](https://md.ingress.observer/?sample), drop a file onto the editor or paste from the clipboard. Convert HEIC and HEIF photos to JPEG first.
2. **Frame the subject.** Drag the photo into place. Use **Fill** to cover the opening or **Fit** to see the entire photo. Check the corners after rotating.
3. **Set the title.** Enter the city or event name in **Text**. If the title runs past the frame, try **Auto-fit size**. Check the 42px preview before settling on the spacing.
4. **Export.** Confirm that you have permission to use the images commercially, then choose **Download PNG**. Send the resulting file through the event submission process yourself.

The editor uses the Mission Day template without a partner logo.

<p align="center">
  <a href="https://md.ingress.observer/?sample"><img src="docs/screenshots/badge-sample.png" width="256" alt="Beijing 2027 badge exported from the sample photo"></a>
</p>

### Touch controls

On a phone, tap the active tool to collapse its panel.

<p align="center">
  <img src="docs/screenshots/mobile-dark.png" width="280" alt="Phone editor with controls below the photo">
</p>

<details>
<summary>More screenshots · Tablet editor</summary>

On a tablet, switch tools from the rail.

<p align="center">
  <img src="docs/screenshots/tablet-light.png" width="600" alt="Tablet editor with the tool rail beside the badge">
</p>

</details>

Choose English, [繁體中文](https://md.ingress.observer/?lang=zh-Hant), [简体中文](https://md.ingress.observer/?lang=zh-Hans) or [日本語](https://md.ingress.observer/?lang=ja).

## Prepare a set

Add the photos to the image list. Each keeps its own crop and edit history. Use Shift-click for a range or Cmd/Ctrl-click for individual images.

Reorder the list before exporting selected badges or the whole set as a ZIP. The numbering follows the list order.

<details>
<summary>Keyboard shortcuts and export troubleshooting</summary>

### Keyboard shortcuts

| Action | Shortcut |
| --- | --- |
| Add images / save active PNG | Cmd or Ctrl + O / S |
| Undo / redo | Cmd/Ctrl + Z / Cmd/Ctrl + Shift + Z |
| Move the photo | Arrow keys, with Shift for 10px steps |
| Fill / fit / centre | F / G / C |
| Zoom / rotate | + or − / [ or ] |
| Flip horizontally / vertically | H / V |
| Move an image in the list | Option or Alt + ↑ / ↓ |
| Drag without snapping | Hold Option or Alt |

Double-click a slider label to restore its default.

If the export looks soft, reduce the zoom or start with a larger photo. If a character is missing, check the font warning before exporting.

</details>

## What stays on your device

The editor does not upload photos. It saves preferences such as language, theme and editor settings in local storage.

Keep your original files and download finished badges before leaving the page. The browser may request interface fonts from Google Fonts.

<details>
<summary>Run the editor locally and check an export</summary>

## Run locally

Use Node.js 24 or later and the checked-in lockfile. Run these commands in a fresh checkout.

```sh
npm ci
npm run dev
```

Open the address printed by Vite and append `?sample` for a repeatable test. Change the crop, undo the change, switch languages and export a PNG. Confirm that the file is opaque and measures 512 × 512.

Run `npm run typecheck` and `npm run build` to check the app and produce `dist/`.

For a local production preview, run `go run .` with Go 1.25 or later. The [static server](server.go) defaults to port 3000 and reads `PORT`.

For Cloudflare, review [wrangler.toml](wrangler.toml) and [the response headers](public/_headers) before running `npm run deploy`.

### Where an export comes from

[Decoding](src/lib/decode.ts) prepares the image. [Geometry](src/lib/geometry.ts) handles positioning. [Rendering](src/lib/render.ts) combines the photo, template and type. [Exporting](src/lib/exporting.ts) writes the PNG or ZIP.

When changing any of these, compare the editor, the smallest preview and the downloaded file.

</details>

## Artwork and licence

This unofficial tool has no affiliation with Niantic Spatial. The [badge template](public/templates/md-without-partner.png) belongs to Niantic Spatial, Inc. and is excluded from the code licence. See [NOTICE](NOTICE) and the [font licence](public/fonts/OFL.txt).

The code and bundled sample artwork use [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). The [earlier MIT terms](LICENSE-MIT) still apply where indicated.
