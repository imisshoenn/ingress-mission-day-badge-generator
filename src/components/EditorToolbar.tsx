import CenterFocusStrongRounded from "@mui/icons-material/CenterFocusStrongRounded";
import CropFreeRounded from "@mui/icons-material/CropFreeRounded";
import FilterCenterFocusRounded from "@mui/icons-material/FilterCenterFocusRounded";
import FitScreenRounded from "@mui/icons-material/FitScreenRounded";
import FlipRounded from "@mui/icons-material/FlipRounded";
import GridOnRounded from "@mui/icons-material/GridOnRounded";
import RedoRounded from "@mui/icons-material/RedoRounded";
import RotateLeftRounded from "@mui/icons-material/RotateLeftRounded";
import RotateRightRounded from "@mui/icons-material/RotateRightRounded";
import UndoRounded from "@mui/icons-material/UndoRounded";
import VisibilityRounded from "@mui/icons-material/VisibilityRounded";
import ZoomInRounded from "@mui/icons-material/ZoomInRounded";
import ZoomOutRounded from "@mui/icons-material/ZoomOutRounded";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import ToggleButton from "@mui/material/ToggleButton";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import MoreHorizRounded from "@mui/icons-material/MoreHorizRounded";
import Popover from "@mui/material/Popover";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState, type ReactNode } from "react";
import { useT } from "../i18n";
import { actions } from "../lib/actions";
import { coverScale } from "../lib/geometry";
import { combo, IS_MAC, MOD, SHIFT } from "../lib/keys";
import { selectActive, selectTemplate, useStore } from "../lib/store";
import { MONO, SIZE, TOUCH } from "../theme";
import { labelSx } from "./Rule";

function Tool({
  title,
  onClick,
  disabled,
  active,
  children,
}: {
  title: string;
  onClick: () => void;
  disabled?: boolean;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <Tooltip title={title}>
      <span>
        <IconButton
          aria-label={title}
          aria-pressed={active}
          onClick={onClick}
          disabled={disabled}
          sx={active ? { bgcolor: "var(--ing-res-soft)", color: "var(--ing-res) !important", border: "1px solid var(--ing-res)" } : undefined}
        >
          {children}
        </IconButton>
      </span>
    </Tooltip>
  );
}

function ViewToggle({ title, value, onChange, children }: { title: string; value: boolean; onChange: () => void; children: ReactNode }) {
  return (
    <Tooltip title={title}>
      <ToggleButton
        value="on"
        size="small"
        selected={value}
        onChange={onChange}
        aria-label={title}
        sx={{
          border: "1px solid transparent !important",
          p: 0,
          borderRadius: "var(--radius-pill)",
          color: "var(--ing-ink-55)",
          "&:hover": { bgcolor: "var(--ing-hover)", color: "var(--ing-ink)" },
          "&.Mui-selected, &.Mui-selected:hover": {
            bgcolor: "var(--ing-res-soft)",
            color: "var(--ing-res)",
            borderColor: "transparent !important",
          },
        }}
      >
        {children}
      </ToggleButton>
    </Tooltip>
  );
}

export function EditorToolbar() {
  const t = useT();
  const active = useStore(selectActive);
  const tpl = useStore(selectTemplate);
  const ghost = useStore((s) => s.ghost);
  const guides = useStore((s) => s.guides);
  const snap = useStore((s) => s.snap);
  const ready = active?.status === "ready";
  const zoom = ready && tpl ? `${Math.round((active.transform.scale / coverScale(active, tpl.imageArea, 0)) * 100)}%` : "—";
  const set = useStore.setState;
  const compact = useMediaQuery("(max-width: 1199.95px), (pointer: coarse)");
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const extra = (
    <>
      <Tool title={t("toolbar.rotateLeft", { key: combo(SHIFT, "[") })} onClick={() => actions.rotate(-90)} disabled={!ready}>
        <RotateLeftRounded />
      </Tool>
      <Tool title={t("toolbar.rotateRight", { key: combo(SHIFT, "]") })} onClick={() => actions.rotate(90)} disabled={!ready}>
        <RotateRightRounded />
      </Tool>
      <Tool title={t("toolbar.flipH")} onClick={() => actions.flip("h")} disabled={!ready} active={!!active?.transform.flipH}>
        <FlipRounded />
      </Tool>
      <Tool title={t("toolbar.flipV")} onClick={() => actions.flip("v")} disabled={!ready} active={!!active?.transform.flipV}>
        <FlipRounded sx={{ transform: "rotate(90deg)" }} />
      </Tool>
      <Divider orientation="vertical" flexItem sx={{ mx: { xs: 0, xl: 0.5 }, my: 1 }} />
      <Tool title={t("toolbar.fill")} onClick={actions.fill} disabled={!ready}>
        <CropFreeRounded />
      </Tool>
      <Tool title={t("toolbar.fit")} onClick={actions.fit} disabled={!ready}>
        <FitScreenRounded />
      </Tool>
      <Tool title={t("toolbar.center")} onClick={actions.center} disabled={!ready}>
        <FilterCenterFocusRounded />
      </Tool>
      <Divider orientation="vertical" flexItem sx={{ mx: { xs: 0, xl: 0.5 }, my: 1 }} />
      <ViewToggle title={t("toolbar.ghost")} value={ghost} onChange={() => set({ ghost: !ghost })}>
        <VisibilityRounded />
      </ViewToggle>
      <ViewToggle title={t("toolbar.guides")} value={guides} onChange={() => set({ guides: !guides })}>
        <GridOnRounded />
      </ViewToggle>
      <ViewToggle title={t("toolbar.snap", { alt: IS_MAC ? "⌥ Option" : "Alt" })} value={snap} onChange={() => set({ snap: !snap })}>
        <CenterFocusStrongRounded />
      </ViewToggle>
    </>
  );

  return (
    <Stack sx={{ alignItems: "center", gap: 1, flex: "none" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: 0,
          px: 1,
          py: 0.5,
          maxWidth: "100%",
          flexWrap: "nowrap",
          justifyContent: "center",
          borderRadius: "var(--radius-pill)",
          bgcolor: "var(--ing-panel)",
          border: "none",
          color: "var(--ing-ink-75)",
          "& .MuiIconButton-root, & .MuiToggleButton-root": {
            p: 0,
            width: { xs: 32, lg: 32, xl: SIZE.pill },
            height: SIZE.pill,
            minHeight: 0,
            [TOUCH]: { width: SIZE.touch, height: SIZE.touch },
          },
          "& .MuiSvgIcon-root": { fontSize: 20 },
          "& .MuiIconButton-root": {
            color: "var(--ing-ink-75)",
            borderRadius: "var(--radius-pill)",
            "&:hover": { bgcolor: "var(--ing-hover)", color: "var(--ing-ink)" },
            "&.Mui-disabled": { color: "var(--ing-ink-55)", opacity: 0.32 },
          },
          "& .MuiDivider-root": { borderColor: "var(--ing-border)" },
          "@media (max-width: 1199.95px), (pointer: coarse)": {
            flexWrap: "nowrap",
            justifyContent: "center",
            overflowX: "auto",
            overscrollBehaviorX: "contain",
            "& .MuiIconButton-root, & .MuiToggleButton-root": { width: 48, height: 48 },
          },
          "& > *": { flex: "none" },
        }}
        role="toolbar"
        aria-label={t("toolbar.label")}
      >
        <Tool title={t("toolbar.zoomOut")} onClick={() => actions.zoom(1 / 1.15)} disabled={!ready}>
          <ZoomOutRounded />
        </Tool>
        <Typography
          sx={{
            fontFamily: MONO,
            fontSize: 12,
            fontWeight: 700,
            width: 48,
            textAlign: "center",
            color: "var(--ing-ink)",
            fontVariantNumeric: "tabular-nums",
          }}
          aria-live="polite"
        >
          {zoom}
        </Typography>
        <Tool title={t("toolbar.zoomIn")} onClick={() => actions.zoom(1.15)} disabled={!ready}>
          <ZoomInRounded />
        </Tool>
        <Divider orientation="vertical" flexItem sx={{ mx: { xs: 0, xl: 0.5 }, my: 1 }} />
        <Tool title={t("toolbar.undo", { key: combo(MOD, "Z") })} onClick={actions.undo} disabled={!active?.canUndo}>
          <UndoRounded />
        </Tool>
        <Tool
          title={t("toolbar.redo", { key: IS_MAC ? combo(SHIFT, MOD, "Z") : combo(MOD, "Y") })}
          onClick={actions.redo}
          disabled={!active?.canRedo}
        >
          <RedoRounded />
        </Tool>
        <Divider orientation="vertical" flexItem sx={{ mx: { xs: 0, xl: 0.5 }, my: 1 }} />
        {compact ? (
          <>
            <IconButton aria-label={t("toolbar.label")} aria-expanded={!!anchor} aria-haspopup="dialog" onClick={(e) => setAnchor(e.currentTarget)}>
              <MoreHorizRounded />
            </IconButton>
            <Popover
              open={!!anchor}
              anchorEl={anchor}
              onClose={() => setAnchor(null)}
              anchorOrigin={{ vertical: "top", horizontal: "right" }}
              transformOrigin={{ vertical: "bottom", horizontal: "right" }}
            >
              <Box className="extra-tools" role="dialog" aria-label={t("toolbar.label")}>
                {extra}
              </Box>
            </Popover>
          </>
        ) : (
          extra
        )}
      </Box>
      {ready && (
        <Typography
          sx={{
            ...labelSx,
            fontSize: 12,
            fontWeight: 400,
            color: "var(--ing-ink-55)",
            textAlign: "center",
            textWrap: "balance",
            display: { xs: "none", lg: "block" },
            [TOUCH]: { display: "none" },
          }}
        >
          {t("toolbar.hint", { alt: IS_MAC ? "⌥ Option" : "Alt" })}
        </Typography>
      )}
    </Stack>
  );
}
