# Ingress Mission Day Badge Generator

**Create a 512 × 512 PNG Ingress Mission Day badge from a photo, entirely in your browser.**

[![Live App](https://img.shields.io/badge/live_app-md.ingress.observer-146c2e?style=flat-square&logo=googlechrome&logoColor=white)](https://md.ingress.observer/)
[![Release](https://img.shields.io/badge/release-v1.4.3-0ea5e9?style=flat-square)](CHANGELOG.md)
[![React & MUI](https://img.shields.io/badge/React_19_·_MUI_9-007fff?style=flat-square&logo=mui&logoColor=white)](https://mui.com)
[![Vite](https://img.shields.io/badge/Vite-8-646cff?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Cloudflare Workers](https://img.shields.io/badge/Cloudflare-Workers-f38020?style=flat-square&logo=cloudflare&logoColor=white)](wrangler.toml)
[![License: MITNC-1.0](https://img.shields.io/badge/license-MITNC--1.0-22c55e?style=flat-square)](LICENSE)

[Try the Beijing sample](https://md.ingress.observer/?sample) or start with your own photo. The editor uses the template without a partner logo.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/screenshots/editor-dark.png">
  <img src="docs/screenshots/editor-light.png" alt="The Beijing skyline framed inside a Mission Day badge, with editing tools beside the preview">
</picture>

## Make your first badge

1. **Add a photo.** Drop it into the editor, paste it or use the file picker. For a HEIC or HEIF photo, export a JPEG first.
2. **Frame the subject.** Drag the photo into place. Use **Fill** to cover the opening or **Fit** to see the entire photo. Check the corners after rotating.
3. **Set the title.** Enter the city or event name in **Text**. If the title runs past the frame, try **Auto-fit size**. Check the 42px preview before settling on the spacing.
4. **Export.** Confirm that you have permission to use the images commercially, then choose **Download PNG**. Send the resulting file through the event submission process yourself.

| On a phone | Exported PNG |
| --- | --- |
| <img src="docs/screenshots/mobile-dark.png" width="170" alt="Phone editor with controls beneath the artwork"> | <img src="docs/screenshots/badge-sample.png" width="256" alt="Beijing 2027 badge with a skyline at dusk"> |

On a phone, tap the active tool to collapse its panel and see more of the photo. On a [tablet](docs/screenshots/tablet-light.png), switch tools from the rail. The editor supports English, [繁體中文](https://md.ingress.observer/?lang=zh-Hant), [简体中文](https://md.ingress.observer/?lang=zh-Hans) and [日本語](https://md.ingress.observer/?lang=ja).

## Prepare a set

Add all the candidates to the image list. Each photo has its own edit history. Use Shift-click for a range or Cmd/Ctrl-click for individual images. Reorder the list before exporting selected badges or the whole set as a ZIP. The numbering follows the list order.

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

Double-click a slider label to restore its default. If the export looks soft, reduce the zoom or start with a larger photo. If a character is missing, check the font warning before exporting.

## What stays on your device

The editor does not upload photos. It saves preferences such as language, theme and editor settings in local storage. Keep your original files and download finished badges before leaving the page. The browser may request interface fonts from Google Fonts.

## Run locally

Use Node.js 24 or later and the checked-in lockfile. From a fresh checkout:

```sh
npm ci
npm run dev
```

Open the address printed by Vite and append `?sample` for a repeatable test. Change the crop, undo the change, switch languages and export a PNG. Confirm that the file is opaque and measures 512 × 512.

Run `npm run typecheck` and `npm run build` to check the app and produce `dist/`. For a local production preview, run `go run .` with Go 1.25 or later. The [static server](server.go) defaults to port 3000 and reads `PORT`. For Cloudflare, review [wrangler.toml](wrangler.toml) and [the response headers](public/_headers) before running `npm run deploy`.

### Where an export comes from

[Decoding](src/lib/decode.ts) prepares the image. [Geometry](src/lib/geometry.ts) handles positioning. [Rendering](src/lib/render.ts) combines the photo, template and type. [Exporting](src/lib/exporting.ts) writes the PNG or ZIP. When changing any of these, compare the editor, the smallest preview and the downloaded file.

## Artwork and licence

This unofficial tool has no affiliation with Niantic Spatial. The [badge template](public/templates/md-without-partner.png) belongs to Niantic Spatial, Inc. and is excluded from the code licence. See [NOTICE](NOTICE) and the [font licence](public/fonts/OFL.txt).

The code and bundled sample artwork use [MIT + NO CLAUDE (MITNC-1.0)](LICENSE). The [earlier MIT terms](LICENSE-MIT) still apply where indicated.
