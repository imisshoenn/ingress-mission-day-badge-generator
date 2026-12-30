import CheckCircleRounded from "@mui/icons-material/CheckCircleRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import ErrorRounded from "@mui/icons-material/ErrorRounded";
import InfoRounded from "@mui/icons-material/InfoRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Slide from "@mui/material/Slide";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useT } from "../i18n";
import { dismissToast, useStore } from "../lib/store";
import { SANS } from "../theme";

export function Toasts() {
  const tr = useT();
  const toasts = useStore((s) => s.toasts);
  return (
    <Stack
      spacing={1}
      role="status"
      data-layer="toasts"
      aria-live="polite"
      sx={{
        position: "fixed",
        zIndex: (th) => th.zIndex.snackbar,
        pointerEvents: "none",
        "& button": { pointerEvents: "auto" },
        right: 16,
        bottom: { xs: "auto", md: 16 },
        top: { xs: "calc(66px + env(safe-area-inset-top))", md: "auto" },
        left: { xs: 16, sm: "auto" },
        maxWidth: { sm: 440 },
      }}
    >
      {toasts.map((t) => {
        const Icon = t.kind === "error" ? ErrorRounded : t.kind === "success" ? CheckCircleRounded : InfoRounded;
        return (
          <Slide key={t.id} direction="up" in mountOnEnter>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 1.5,
                pl: 1.5,
                pr: 1,
                py: 1,
                borderRadius: "var(--radius-pill)",
                bgcolor: "var(--ing-panel-elevated)",
                color: "var(--ing-ink)",
                border: "1px solid var(--ing-border-strong)",
                boxShadow: "var(--shadow-overlay)",
              }}
            >
              <Icon sx={{ fontSize: 20, color: t.kind === "error" ? "error.main" : t.kind === "success" ? "var(--ing-enl)" : "var(--ing-res)" }} />
              <Typography sx={{ flex: 1, minWidth: 0, overflowWrap: "anywhere", fontFamily: SANS, fontWeight: 500, fontSize: 14, py: 0.5 }}>
                {t.text}
              </Typography>
              {t.action && (
                <Button
                  size="small"
                  onClick={() => {
                    t.action!.run();
                    dismissToast(t.id);
                  }}
                  variant="contained"
                  sx={{ minHeight: 28, px: 1.5, fontSize: 12 }}
                >
                  {t.action.label}
                </Button>
              )}
              <IconButton size="small" aria-label={tr("toast.dismiss")} onClick={() => dismissToast(t.id)} sx={{ width: 48, height: 48 }}>
                <CloseRounded sx={{ fontSize: 16 }} />
              </IconButton>
            </Box>
          </Slide>
        );
      })}
    </Stack>
  );
}
