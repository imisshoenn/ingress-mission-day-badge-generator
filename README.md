<p align="center">
  <img src="public/brand/logo-256.webp" width="96" alt="Ingress Mission Day Badge Generator">
</p>

<h1 align="center">Ingress Mission Day Badge Generator</h1>

<p align="center">
  Frame a photo, set the event title and download a 512 × 512 PNG in your browser.
</p>

<p align="center">
  <a href="https://md.ingress.observer/">Open editor</a> &nbsp;·&nbsp;
  <a href="https://md.ingress.observer/?sample">Try the Beijing sample</a> &nbsp;·&nbsp;
  <a href="#prepare-a-set">Batch export</a> &nbsp;·&nbsp;
  <a href="CHANGELOG.md">Release notes</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/editor-dark.png">
    <img src="docs/screenshots/editor-light.png" alt="The Beijing skyline framed inside a Mission Day badge, with editing tools beside the preview">
  </picture>
</p>

## Make your first badge

Start with the [Beijing skyline](https://md.ingress.observer/?sample) to try the controls. The editor uses the Mission Day template without a partner logo.

1. **Add a photo.** Drop it into the editor, paste it or use the file picker. For a HEIC or HEIF photo, export a JPEG first.
2. **Frame the subject.** Drag the photo into place. Use **Fill** to cover the opening or **Fit** to see the entire photo. Check the corners after rotating.
3. **Set the title.** Enter the city or event name in **Text**. If the title runs past the frame, try **Auto-fit size**. Check the 42px preview before settling on the spacing.
4. **Export.** Confirm that you have permission to use the images commercially, then choose **Download PNG**. Send the resulting file through the event submission process yourself.

### From phone to finished badge

<p align="center">
  <img src="docs/screenshots/mobile-dark.png" width="210" alt="Phone editor with tools below the photo">
</p>

On a phone, tap the active tool to collapse its panel and see more of the photo. On a [tablet](docs/screenshots/tablet-light.png), switch tools from the rail.

The editor supports English, [繁體中文](https://md.ingress.observer/?lang=zh-Hant), [简体中文](https://md.ingress.observer/?lang=zh-Hans) and [日本語](https://md.ingress.observer/?lang=ja).

<p align="center">
  <img src="docs/screenshots/badge-sample.png" width="256" alt="Exported Beijing 2027 badge">
</p>

## Prepare a set

Add the photos to the image list. Each keeps its own crop and edit history. Use Shift-click for a range or Cmd/Ctrl-click for individual images.

Reorder the list before exporting selected badges or the whole set as a ZIP. The numbering follows the list order.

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

## What stays on your device

The editor does not upload photos. It saves preferences such as language, theme and editor settings in local storage.

Keep your original files and download finished badges before leaving the page. The browser may request interface fonts from Google Fonts.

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

## Artwork and licence

This unofficial tool has no affiliation with Niantic Spatial. The [badge template](public/templates/md-without-partner.png) belongs to Niantic Spatial, Inc. and is excluded from the code licence. See [NOTICE](NOTICE) and the [font licence](public/fonts/OFL.txt).

The code and bundled sample artwork use [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). The [earlier MIT terms](LICENSE-MIT) still apply where indicated.
