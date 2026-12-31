import type { Lang } from "./i18n";

/**
 * Latin fonts are bundled locally; the CJK family for the current
 * language is added here, and again when the language changes. Google splits CJK fonts by unicode-range,
 * so a page only downloads the slices it shows. One variable font covers weights 400–700.
 * zh-Hant follows Hong Kong: Chiron Hei HK. The CSP allows fonts.googleapis.com (CSS) and fonts.gstatic.com (files).
 */
const FAMILY: Partial<Record<Lang, string>> = { ja: "Noto+Sans+JP", "zh-Hant": "Chiron+Hei+HK", "zh-Hans": "Noto+Sans+SC" };

const loaded = new Set<string>();
export function loadFonts(lang: Lang) {
  const family = FAMILY[lang];
  if (!family || loaded.has(family)) return;
  loaded.add(family);
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = `https://fonts.googleapis.com/css2?family=${family}:wght@400..700&display=swap`;
  document.head.append(link);
}
