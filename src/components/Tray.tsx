import Box from "@mui/material/Box";
import type { SxProps, Theme } from "@mui/material/styles";
import type { ReactNode } from "react";
import { MONO } from "../theme";

export function Tray({
  children,
  sx,
  component = "div",
  "aria-label": ariaLabel,
}: {
  children: ReactNode;
  sx?: SxProps<Theme>;
  component?: React.ElementType;
  "aria-label"?: string;
}) {
  return (
    <Box
      component={component}
      aria-label={ariaLabel}
      sx={[
        {
          bgcolor: "var(--ing-panel)",

          p: 1.5,
          minHeight: 0,
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}

export function InsetCard({ children, sx, className }: { children: ReactNode; sx?: SxProps<Theme>; className?: string }) {
  return (
    <Box
      className={className}
      sx={[
        {
          minWidth: 0,
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}

export function EyebrowPill({
  children,
  dot = true,
  tone = "res",
  className,
  sx,
}: {
  children: ReactNode;
  dot?: boolean;
  tone?: "res" | "enl";
  className?: string;
  sx?: SxProps<Theme>;
}) {
  return (
    <Box
      component="span"
      className={className}
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          px: 1,
          py: 0.5,

          color: "var(--ing-ink-75)",
          fontFamily: MONO,
          fontSize: 12,
          fontWeight: 600,

          lineHeight: "15px",
          whiteSpace: "nowrap",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {dot && (
        <Box
          component="span"
          aria-hidden="true"
          sx={{
            width: 6,
            height: 6,
            borderRadius: "50%",
            bgcolor: tone === "enl" ? "var(--ing-enl)" : "var(--ing-res)",
            flex: "none",
          }}
        />
      )}
      {children}
    </Box>
  );
}

export function TokenChip({ children, sx }: { children: ReactNode; sx?: SxProps<Theme> }) {
  return (
    <Box
      component="span"
      sx={[
        {
          display: "inline-flex",
          alignItems: "center",
          px: 1,
          py: 0.5,

          color: "var(--ing-ink-75)",
          fontFamily: MONO,
          fontSize: 12,
          fontWeight: 500,
          letterSpacing: "0.03em",
          lineHeight: "15px",
          fontVariantNumeric: "tabular-nums",
          whiteSpace: "nowrap",
        },
        ...(Array.isArray(sx) ? sx : sx ? [sx] : []),
      ]}
    >
      {children}
    </Box>
  );
}
