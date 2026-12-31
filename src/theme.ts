import { createTheme } from "@mui/material/styles";

const CJK = {
  ja: '"Noto Sans JP", "Hiragino Sans", "Hiragino Kaku Gothic ProN", "Yu Gothic UI", "Meiryo UI", Meiryo, "Noto Sans CJK JP"',
  "zh-Hant": '"Chiron Hei HK", "PingFang HK", "PingFang TC", "Microsoft JhengHei UI", "Microsoft JhengHei", "Noto Sans CJK HK", "Noto Sans TC"',
  "zh-Hans": '"Noto Sans SC", "PingFang SC", "Microsoft YaHei UI", "Microsoft YaHei", "Noto Sans CJK SC"',
} as const;
const CJK_EN = `${CJK.ja}, ${CJK["zh-Hant"]}, ${CJK["zh-Hans"]}`;

export const SANS = '"Google Sans Flex", var(--cjk), -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
export const MONO = '"Google Sans Code", var(--cjk), ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
export const DISPLAY = '"Orbitron", "Google Sans Code", var(--cjk), sans-serif';
const forLang = (l: string) => `html:lang(${l}), body [lang]:lang(${l})`;

export const SIZE = { control: 40, pill: 36, touch: 48 } as const;
export const TOUCH = "@media (pointer: coarse)";

export const COLORS = {
  dark: {
    bg: "#191918",
    panel: "#212120",
    panelElevated: "#212120",
    well: "#151514",
    hover: "#323230",
    ink: "#F7F7F5",
    onInk: "#191918",
    ink75: "rgba(238, 240, 227, 0.74)",
    ink55: "rgba(238, 240, 227, 0.69)",
    border: "rgba(238, 240, 227, 0.16)",
    borderStrong: "rgba(238, 240, 227, 0.23)",
    borderSolid: "#F7F7F5",
    gridDot: "rgba(238, 240, 227, 0.09)",
    res: "#FF925B",
    resStrong: "#FF8248",
    resSoft: "rgba(255, 130, 72, 0.16)",
    resRgb: "255,130,72",
    enl: "#3AD45A",
    enlSoft: "rgba(58, 212, 90, 0.14)",
    xm: "#9BA1FF",
    xmSoft: "rgba(108, 114, 206, 0.16)",
    warning: "#FFB84D",
    warningSoft: "rgba(255, 184, 77, 0.13)",
    error: "#FF6B6B",
    errorSoft: "rgba(255, 107, 107, 0.14)",
    disabled: "rgba(238, 240, 227, 0.34)",
  },
  light: {
    bg: "#F7F7F5",
    panel: "#FFFFFF",
    panelElevated: "#FFFFFF",
    well: "#EFEEEB",
    hover: "#E7E6E3",
    ink: "#191918",
    onInk: "#F7F7F5",
    ink75: "rgba(15, 15, 15, 0.72)",
    ink55: "rgba(15, 15, 15, 0.65)",
    border: "rgba(15, 15, 15, 0.16)",
    borderStrong: "rgba(15, 15, 15, 0.23)",
    borderSolid: "#191918",
    gridDot: "rgba(15, 15, 15, 0.10)",
    res: "#AD3909",
    resStrong: "#923007",
    resSoft: "rgba(224, 76, 12, 0.11)",
    resRgb: "224,76,12",
    enl: "#297043",
    enlSoft: "rgba(41, 112, 67, 0.11)",
    xm: "#555BB8",
    xmSoft: "rgba(85, 91, 184, 0.12)",
    warning: "#9A5B00",
    warningSoft: "rgba(154, 91, 0, 0.10)",
    error: "#C92A2A",
    errorSoft: "rgba(201, 42, 42, 0.10)",
    disabled: "rgba(15, 15, 15, 0.34)",
  },
} as const;

export const GUIDE_RGB = COLORS.light.resRgb;
export const GUIDE_RGB_DARK = COLORS.dark.resRgb;

const cssVars = (c: (typeof COLORS)["light"] | (typeof COLORS)["dark"]) => ({
  "--ing-bg": c.bg,
  "--ing-panel": "var(--ds-surface)",
  "--ing-panel-elevated": c.panelElevated,
  "--ing-well": "var(--ds-well)",
  "--ing-hover": c.hover,
  "--ing-ink": "var(--ds-ink)",
  "--ing-on-ink": c.onInk,
  "--ing-ink-75": c.ink75,
  "--ing-ink-55": c.ink55,
  "--ing-border": c.border,
  "--ing-border-strong": c.borderStrong,
  "--ing-border-solid": c.borderSolid,
  "--ing-grid-dot": c.gridDot,
  "--ing-res": "var(--ds-focus)",
  "--ing-res-strong": c.resStrong,
  "--ing-res-soft": c.resSoft,
  "--ing-enl": c.enl,
  "--ing-enl-soft": c.enlSoft,
  "--ing-xm": c.xm,
  "--ing-xm-soft": c.xmSoft,
  "--ing-warning-soft": c.warningSoft,
  "--ing-error-soft": c.errorSoft,
  "--shadow-overlay": "var(--ds-shadow-overlay)",
  "--action": "var(--ds-accent)",
  "--action-hover": "color-mix(in srgb, var(--ds-accent), var(--ds-on-accent) 10%)",
  "--on-action": "var(--ds-on-accent)",
  "--radius-pill": "var(--ds-radius-pill)",
});

const HEADING = { fontFamily: SANS, fontWeight: 500, letterSpacing: "normal" };

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: "class" },
  colorSchemes: {
    light: {
      palette: {
        primary: { main: COLORS.light.ink, dark: COLORS.light.res, contrastText: COLORS.light.onInk },
        secondary: { main: COLORS.light.ink75, contrastText: COLORS.light.panelElevated },
        info: { main: COLORS.light.res },
        success: { main: COLORS.light.enl },
        warning: { main: COLORS.light.warning },
        error: { main: COLORS.light.error },
        background: { default: COLORS.light.bg, paper: COLORS.light.panel },
        text: { primary: COLORS.light.ink, secondary: COLORS.light.ink75, disabled: COLORS.light.disabled },
        divider: COLORS.light.border,
        action: { hover: COLORS.light.hover, selected: COLORS.light.resSoft },
      },
    },
    dark: {
      palette: {
        primary: { main: COLORS.dark.ink, dark: COLORS.dark.res, contrastText: COLORS.dark.onInk },
        secondary: { main: COLORS.dark.ink75, contrastText: COLORS.dark.bg },
        info: { main: COLORS.dark.res },
        success: { main: COLORS.dark.enl },
        warning: { main: COLORS.dark.warning },
        error: { main: COLORS.dark.error },
        background: { default: COLORS.dark.bg, paper: COLORS.dark.panel },
        text: { primary: COLORS.dark.ink, secondary: COLORS.dark.ink75, disabled: COLORS.dark.disabled },
        divider: COLORS.dark.border,
        action: { hover: COLORS.dark.hover, selected: COLORS.dark.resSoft },
      },
    },
  },
  shape: { borderRadius: 16 },
  typography: {
    fontFamily: SANS,
    fontSize: 14,
    h1: { ...HEADING },
    h2: { ...HEADING },
    h3: { ...HEADING },
    h4: { ...HEADING },
    h5: { ...HEADING },
    h6: { ...HEADING, fontSize: 16 },
    subtitle1: { fontWeight: 600 },
    subtitle2: { fontWeight: 600 },
    body1: { fontFamily: SANS, lineHeight: 1.5 },
    body2: { fontFamily: SANS, lineHeight: 20 / 14 },
    button: { fontFamily: SANS, textTransform: "none", fontWeight: 500, fontSize: 14, letterSpacing: "normal" },
    overline: { fontFamily: SANS, textTransform: "none", fontWeight: 600, fontSize: 12, letterSpacing: "0.08em", lineHeight: 1.4 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: () => ({
        html: { "--cjk": CJK_EN },
        [forLang("en")]: { "--cjk": CJK_EN },
        ...Object.fromEntries(Object.entries(CJK).map(([l, stack]) => [forLang(l), { "--cjk": stack }])),
        "body [lang]": { fontFamily: SANS },
        ":root": cssVars(COLORS.light),
        ".dark": cssVars(COLORS.dark),
        body: {
          backgroundColor: "var(--ing-bg)",
          color: "var(--ing-ink)",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
        },
        "::selection": { background: "var(--ing-res-soft)", color: "var(--ing-ink)" },
      }),
    },
    MuiPaper: { defaultProps: { elevation: 0 }, styleOverrides: { root: { backgroundImage: "none" } } },
    MuiButtonBase: {
      defaultProps: { disableRipple: true },
      styleOverrides: {
        root: {
          "&:focus-visible": {
            outline: "2px solid var(--ing-res)",
            outlineOffset: 2,
          },
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: "var(--radius-pill)",
          paddingInline: 16,
          minHeight: SIZE.control,
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 14,
          letterSpacing: "normal",
          textTransform: "none",
          transition: "background-color var(--ds-feedback) var(--ds-ease), border-color var(--ds-feedback) var(--ds-ease), color var(--ds-feedback) var(--ds-ease), transform .1s ease",
          "&:active": { transform: "scale(.985)" },
        },
        contained: {
          backgroundColor: "var(--action)",
          color: "var(--on-action)",
          "&:hover": { backgroundColor: "var(--action-hover)" },
          "&.Mui-disabled": {
            backgroundColor: "var(--ing-well)",
            borderColor: "var(--ing-border)",
            color: "var(--ing-ink-55)",
            opacity: 0.65,
          },
        },
        outlined: {
          border: 0,
          color: "var(--ds-on-tonal)",
          backgroundColor: "var(--ds-tonal)",
          "&:hover": {
            borderColor: "var(--ing-border-solid)",
            backgroundColor: "var(--ing-hover)",
          },
        },
        text: {
          color: "var(--ing-ink-75)",
          "&:hover": { backgroundColor: "var(--ing-hover)", color: "var(--ing-ink)" },
        },
        sizeLarge: { minHeight: 48, fontSize: 14, paddingInline: 24 },
        sizeSmall: { minHeight: SIZE.pill, paddingInline: 12, fontSize: 14 },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: "50%",
          color: "var(--ing-ink-75)",
          transition: "background-color var(--ds-feedback) var(--ds-ease), color var(--ds-feedback) var(--ds-ease), border-color var(--ds-feedback) var(--ds-ease)",
          "&:hover": { backgroundColor: "var(--ing-hover)", color: "var(--ing-ink)" },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          fontFamily: SANS,
          textTransform: "none",
          fontWeight: 600,
          fontSize: 12,
          borderRadius: "var(--radius-pill)",
          padding: "0 12px",
          minHeight: SIZE.pill,
          border: "1px solid var(--ing-border) !important",
          color: "var(--ing-ink-55)",
          "&.Mui-selected, &.Mui-selected:hover": {
            backgroundColor: "var(--ing-res-soft)",
            color: "var(--ing-res)",
            borderColor: "var(--ing-res) !important",
          },
        },
      },
    },
    MuiTooltip: {
      defaultProps: { enterDelay: 380 },
      styleOverrides: {
        tooltip: {
          fontFamily: SANS,
          fontSize: 14,
          fontWeight: 500,
          borderRadius: "var(--radius-pill)",
          padding: "4px 12px",
          backgroundColor: "var(--ing-ink)",
          color: "var(--ing-on-ink)",
        },
      },
    },
    MuiAlert: {
      styleOverrides: {
        root: {
          borderRadius: "var(--radius-pill)",
          alignItems: "center",
          fontSize: 14,
          fontWeight: 500,
          padding: "8px 12px",
        },
        outlined: {
          border: "1px solid var(--ing-border)",
          borderLeftWidth: 3,
          "&.MuiAlert-colorSuccess": {
            backgroundColor: "var(--ing-enl-soft)",
            borderLeftColor: "var(--ing-enl)",
          },
          "&.MuiAlert-colorWarning": {
            backgroundColor: "var(--ing-warning-soft)",
          },
          "&.MuiAlert-colorError": {
            backgroundColor: "var(--ing-error-soft)",
          },
        },
      },
    },
    MuiSlider: {
      defaultProps: { size: "small" },
      styleOverrides: {
        root: { color: "var(--ing-res)", height: 8, padding: "16px 0" },
        rail: { backgroundColor: "var(--ing-border-strong)", opacity: 1, height: 8, borderRadius: 8 },
        track: { height: 8, border: "none", borderRadius: 8 },
        thumb: {
          width: 8,
          height: 32,
          borderRadius: 8,
          backgroundColor: "var(--ing-res)",
          border: "2px solid var(--ing-panel)",
          boxShadow: "none",
          "&:hover, &.Mui-active": { boxShadow: "0 0 0 4px var(--ing-res-soft)" },
          "&.Mui-focusVisible": { boxShadow: "0 0 0 4px var(--ing-res-soft)" },
        },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: "var(--radius-pill)",
          backgroundColor: "var(--ing-well)",
          fontFamily: SANS,
          "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--ing-border-strong)", transition: "border-color var(--ds-feedback) var(--ds-ease)" },
          "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "var(--ing-ink)" },
          "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "var(--ing-res)", borderWidth: 2 },
        },
      },
    },
    MuiInputLabel: {
      styleOverrides: { root: { fontFamily: SANS, fontWeight: 500, "&.Mui-focused": { color: "var(--ing-res)" } } },
    },
    MuiCheckbox: {
      styleOverrides: {
        root: {
          color: "var(--ing-ink-55)",
          "&.Mui-checked, &.MuiCheckbox-indeterminate": { color: "var(--ing-res)" },
        },
      },
    },
    MuiSwitch: {
      styleOverrides: {
        root: { width: 44, height: 24, padding: 0 },
        switchBase: {
          padding: 4,
          "&.Mui-checked": {
            transform: "translateX(20px)",
            color: "#FFFFFF",
            "& + .MuiSwitch-track": { backgroundColor: "var(--ing-res)", borderColor: "var(--ing-res)", opacity: 1 },
          },
        },
        thumb: { width: 16, height: 16, borderRadius: "50%", boxShadow: "none" },
        track: { borderRadius: "var(--radius-pill)", backgroundColor: "var(--ing-well)", border: "1px solid var(--ing-border-strong)", opacity: 1 },
      },
    },
    MuiChip: { styleOverrides: { root: { borderRadius: "var(--radius-pill)", fontFamily: SANS, fontWeight: 600 } } },
    MuiListItemButton: { styleOverrides: { root: { borderRadius: "var(--ds-radius-media)" } } },
    MuiDivider: { styleOverrides: { root: { borderColor: "var(--ing-border)" } } },
    MuiPopover: {
      styleOverrides: {
        paper: {
          backgroundColor: "var(--ds-menu)",
          borderRadius: "var(--ds-radius-overlay)",
          border: 0,
          boxShadow: "var(--shadow-overlay)",
        },
      },
    },
    MuiAccordion: {
      styleOverrides: {
        root: {
          borderRadius: "var(--ds-radius-media)",
          border: "1px solid var(--ing-border)",
          backgroundColor: "var(--ing-well)",
          boxShadow: "none",
          "&:before": { display: "none" },
        },
      },
    },
  },
});
