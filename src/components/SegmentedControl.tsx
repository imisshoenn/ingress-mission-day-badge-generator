import Box from "@mui/material/Box";
import type { ReactNode } from "react";
import { SANS } from "../theme";

export type SegmentedOption<T extends string> = {
  value: T;
  label: ReactNode;
  "aria-label"?: string;
  title?: string;
};

export function SegmentedControl<T extends string>({
  value,
  onChange,
  options,
  "aria-label": ariaLabel,
  fullWidth = false,
  size = "md",
  iconOnly = false,
}: {
  value: T;
  onChange: (v: T) => void;
  options: SegmentedOption<T>[];
  "aria-label": string;
  fullWidth?: boolean;
  size?: "sm" | "md";
  iconOnly?: boolean;
}) {
  const height = size === "sm" ? 32 : 40;

  const onKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (idx + 1) % options.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (idx - 1 + options.length) % options.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = options.length - 1;
    if (next < 0) return;
    e.preventDefault();
    onChange(options[next].value);
    const parent = (e.currentTarget as HTMLElement).parentElement;
    const buttons = parent?.querySelectorAll<HTMLButtonElement>('[role="radio"]');
    buttons?.[next]?.focus();
  };

  return (
    <Box
      role="radiogroup"
      aria-label={ariaLabel}
      sx={{
        display: fullWidth ? "flex" : "inline-flex",
        width: fullWidth ? "100%" : "auto",
        alignItems: "center",
        gap: "2px",
        p: "3px",
        borderRadius: "var(--radius-pill)",
        bgcolor: "var(--ing-well)",
        border: 0,
        flex: "none",
      }}
    >
      {options.map((opt, idx) => {
        const active = opt.value === value;
        return (
          <Box
            key={opt.value}
            component="button"
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={opt["aria-label"]}
            title={opt.title}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(opt.value)}
            onKeyDown={(e) => onKeyDown(e, idx)}
            sx={{
              flex: fullWidth ? 1 : "none",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 0.5,
              height,
              minWidth: iconOnly ? 32 : 0,
              px: iconOnly ? 0 : 0.5,
              border: 0,
              borderRadius: "var(--radius-pill)",
              cursor: "pointer",
              fontFamily: SANS,
              fontSize: size === "sm" ? 12 : 14,
              fontWeight: active ? 650 : 500,
              "@media (pointer: coarse)": { minHeight: 48, minWidth: iconOnly ? 48 : 0 },
              lineHeight: 1,
              whiteSpace: "nowrap",
              userSelect: "none",
              bgcolor: active ? "var(--ds-tonal)" : "transparent",

              color: active ? "var(--ds-on-tonal)" : "var(--ing-ink-55)",
              touchAction: "manipulation",
              transition: "background-color var(--ds-feedback) var(--ds-ease), color var(--ds-feedback) var(--ds-ease)",
              "&:hover": { color: "var(--ing-ink)" },
              "&:focus-visible": { outline: "2px solid var(--ing-res)", outlineOffset: 1 },
              "& svg": { fontSize: 20, display: "block" },
            }}
          >
            {opt.label}
          </Box>
        );
      })}
    </Box>
  );
}
