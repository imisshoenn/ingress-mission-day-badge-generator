# Responsive editor audit

Chrome viewport emulation with local sample artwork. External requests were blocked. These checks cover layout and interaction in Chromium. Real devices, Safari, native file and color dialogs, and OS keyboards need separate verification.

## Viewports in CSS pixels

| Layout | Width × height |
| --- | --- |
| Compact | 320×568, 360×740, 390×844, 412×915, 599×800 |
| Rail and lower panel | 600×900, 768×1024, 899×1100 |
| Rail and side panel | 600×380, 720×480, 844×390, 900×680, 1024×768, 1199×820 |
| Persistent columns | 1200×800, 1280×720, 1440×900, 1920×1080 |

## Component coverage

The 18 viewport checks opened Photo, Text, Export and the image list, exercised keyboard zoom and Undo, selected a background swatch, entered a long title, imported multiple files and opened the language menu. Compact layouts also exercised Settings, extra tools and panel toggling. The checks flagged page overflow, control overflow above 2px (excluding intentional ellipses), and undersized touch targets on buttons, sliders, form labels and color inputs in touch profiles. No remaining flags on the final pass.

| Area | Finding and change |
| --- | --- |
| Header, language and appearance | Increased touch targets, including the three theme options. Moved settings and footer links into a popover on rail layouts. |
| Image list and thumbnails | Removed the horizontal strip from tablet layouts. Kept selection and deletion available in the rail panel. |
| Stage, badge preview and toolbar | Separated the canvas from panels with surface color and a soft edge. Wrapped toolbar commands on the narrowest canvas. |
| Navigation and sheets | Kept phone navigation stationary. Added a keyboard-operable resizing handle and a collapsible rail inspector. |
| Photo and Text | Aligned values with sliders, kept X and Y paired, and placed the hex value beside the color label. Swatches have independent visual and hit sizes. |
| Alerts, export and status messages | Kept validation near its field. Checked long text, permission checkbox, downloads, broken file entry and delete recovery. |

## Additional checks

- Empty state through PNG download at widths 320, 390, 768, 844, 1024, 1200 and 1440. Checked both dimensions of each 512 × 512 PNG.
- Delete, Undo and two-file ZIP at 320, 1024 and 1440. Checked archive entry count and PNG widths. Visited all tool panels in Traditional Chinese, Simplified Chinese and Japanese at those widths.
- Swiped the handle and kept the edited title through 390 → 844 → 768 → 1024 → 1440 → 390. Simulated a keyboard by reducing the viewport to 390 × 410.
- Exercised light and dark themes and reduced motion. The checks do not cover every combination of locale, theme, input method and browser.

At 320, 390, 1024, 1200 and 1440 CSS pixels, checked language selection and the available settings and overflow popovers. All 11 measured surfaces had 24px corners, no border and no horizontal overflow.

## Locale and surface regression checks for 1.4.2

At 1440px, switching from English to Chinese moved the theme icons by 48px. At 1200px, Japanese text wrapping reduced the preview by 36px. Header controls now reserve space for the language abbreviation and download action. The toolbar hint and footer have room for two lines.

In Chrome, switch English → Simplified Chinese → Traditional Chinese → Japanese → English without reloading. Compare the bounding rectangles of header icons, navigation icons, toolbar icons, inspector tabs and preview canvas at each step. The measured positions and sizes stayed stable to the nearest CSS pixel at widths 320, 390, 600, 768, 844, 1024, 1200, 1280, 1440 and 1920.

The canvas now uses a flat surface and no inset shadow. Language options share a menu with a checkmark for the current locale. The 18 viewport checks also clicked the percentage unit to focus the numeric field, entered 125 and committed with Enter. Coarse-pointer profiles checked the 48px field height.
