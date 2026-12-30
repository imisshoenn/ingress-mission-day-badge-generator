import AddRounded from "@mui/icons-material/AddRounded";
import CheckRounded from "@mui/icons-material/CheckRounded";
import CloseRounded from "@mui/icons-material/CloseRounded";
import DeleteOutlineRounded from "@mui/icons-material/DeleteOutlineRounded";
import ErrorOutlineRounded from "@mui/icons-material/ErrorOutlineRounded";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import Typography from "@mui/material/Typography";
import { useRef, useState } from "react";
import { useT } from "../i18n";
import { combo, MOD, SHIFT } from "../lib/keys";
import { moveItem, removeItems, select, selectAll, useStore, type Item } from "../lib/store";
import { SANS, MONO, SIZE, TOUCH } from "../theme";
import { BadgeCanvas } from "./BadgeCanvas";
import { labelSx } from "./Rule";
import { EyebrowPill, InsetCard } from "./Tray";

/** Compact (tablet/phone) tile: 64px badge plus 8px padding each side. Add tile matches it. */
const THUMB = 80;

/**
 * Image queue inside an Ingress tactical module frame.
 * Click selects, Cmd/Ctrl-click toggles, Shift-click selects a range, drag or Alt+↑/↓ reorders.
 */
export function ImageList({ onAdd, horizontal }: { onAdd: () => void; horizontal: boolean }) {
  const t = useT();
  const items = useStore((s) => s.items);
  const selected = useStore((s) => s.selected);
  const activeId = useStore((s) => s.activeId);
  const listRef = useRef<HTMLUListElement>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const pending = useRef<{ id: string; x: number; y: number; pointer: number; el: HTMLElement } | null>(null);
  const suppressClick = useRef(false);

  const allSelected = items.length > 0 && selected.length === items.length;
  const multi = selected.length > 1;

  const onPointerDown = (e: React.PointerEvent<HTMLElement>, id: string) => {
    if (e.button !== 0) return;
    if (e.pointerType === "touch" && !(e.target as HTMLElement).closest("[data-drag-handle]")) return;
    if ((e.target as HTMLElement).closest("[data-no-drag]")) return;
    pending.current = { id, x: e.clientX, y: e.clientY, pointer: e.pointerId, el: e.currentTarget };
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const p = pending.current;
    if (!p || e.pointerId !== p.pointer) return;
    if (!dragId) {
      if (Math.hypot(e.clientX - p.x, e.clientY - p.y) < 6) return;
      setDragId(p.id);
      p.el.setPointerCapture(e.pointerId);
    }
    e.preventDefault();
    const rows = Array.from(listRef.current!.querySelectorAll<HTMLElement>("[data-row-id]"));
    const from = rows.findIndex((el) => el.dataset.rowId === p.id);
    const pos = horizontal ? e.clientX : e.clientY;
    let to = from;
    rows.forEach((el, i) => {
      if (i === from) return;
      const r = el.getBoundingClientRect();
      const mid = horizontal ? r.left + r.width / 2 : r.top + r.height / 2;
      if (i < from && pos < mid) to = Math.min(to, i);
      if (i > from && pos > mid) to = Math.max(to, i);
    });
    if (to !== from) moveItem(from, to);
  };

  const endDrag = (e: React.PointerEvent) => {
    const p = pending.current;
    if (!p || e.pointerId !== p.pointer) return;
    if (dragId) {
      suppressClick.current = true;
      setTimeout(() => (suppressClick.current = false), 0);
    }
    pending.current = null;
    setDragId(null);
  };

  const onRowClick = (e: React.MouseEvent, id: string) => {
    if (suppressClick.current) return;
    select(id, e.shiftKey ? "range" : e.metaKey || e.ctrlKey ? "toggle" : "single");
  };

  const onRowKey = (e: React.KeyboardEvent, index: number) => {
    if (!e.altKey) return;
    const back = e.key === "ArrowUp" || e.key === "ArrowLeft";
    const fwd = e.key === "ArrowDown" || e.key === "ArrowRight";
    if (!back && !fwd) return;
    e.preventDefault();
    e.stopPropagation();
    moveItem(index, Math.max(0, Math.min(items.length - 1, index + (back ? -1 : 1))));
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 0, gap: 1 }}>
      {/* Module header */}
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", px: 0.5, minHeight: 28, flex: "none" }}>
        <Typography
          sx={{
            flex: 1,
            fontFamily: SANS,
            fontSize: 16,
            fontWeight: 600,
            letterSpacing: "-0.02em",

            color: "var(--ing-ink)",
          }}
        >
          {multi ? t("images.selected", { n: selected.length }) : t("images.title")}
        </Typography>
        {items.length > 1 && (
          <Tooltip title={allSelected ? t("images.selectNone") : t("images.selectAllKey", { key: combo(MOD, "A") })}>
            <Checkbox
              size="small"
              checked={allSelected}
              indeterminate={multi && !allSelected}
              onChange={() => selectAll(!allSelected)}
              sx={{ p: 0.5, [TOUCH]: { width: 48, height: 48 } }}
              slotProps={{ input: { "aria-label": allSelected ? t("images.selectNone") : t("images.selectAll") } }}
            />
          </Tooltip>
        )}
        {multi || (horizontal && selected.length > 0) ? (
          <Tooltip title={t("images.delete_other", { n: selected.length })}>
            <IconButton
              size="small"
              onClick={() => removeItems([...selected])}
              aria-label={t("images.deleteSelected")}
              sx={{
                bgcolor: "var(--ing-well)",
                border: "1px solid var(--ing-border-strong)",
                width: 28,
                height: 28,
                [TOUCH]: { width: 48, height: 48 },
              }}
            >
              <DeleteOutlineRounded sx={{ fontSize: 16 }} />
            </IconButton>
          </Tooltip>
        ) : (
          <EyebrowPill tone={items.length > 0 ? "enl" : "res"} dot={items.length > 0}>
            {t("images.count_other", { n: items.length })}
          </EyebrowPill>
        )}
      </Stack>

      <InsetCard sx={{ flex: 1, minHeight: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
        <List
          ref={listRef}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          sx={{
            flex: 1,
            overflow: "auto",
            p: 1,
            display: "flex",
            flexDirection: horizontal ? "row" : "column",
            gap: 1,
          }}
        >
          {items.map((item, index) => (
            <Row
              key={item.id}
              item={item}
              index={index}
              active={item.id === activeId}
              selected={selected.includes(item.id)}
              showCheck={multi}
              dragging={dragId === item.id}
              compact={horizontal}
              onPointerDown={(e) => onPointerDown(e, item.id)}
              onClick={(e) => onRowClick(e, item.id)}
              onKeyDown={(e) => onRowKey(e, index)}
            />
          ))}
          <ListItem disablePadding sx={{ width: horizontal ? "auto" : "100%", flex: "none" }}>
            <Button
              fullWidth={!horizontal}
              variant="outlined"
              startIcon={horizontal ? undefined : <AddRounded sx={{ fontSize: "16px !important" }} />}
              onClick={onAdd}
              aria-label={t("app.addImages")}
              sx={{
                border: "none",
                bgcolor: "transparent",
                color: "var(--ing-ink-75)",
                "&:hover": { bgcolor: "var(--ing-hover)", borderColor: "var(--ing-res) !important", color: "var(--ing-ink)" },
                ...(horizontal
                  ? { width: THUMB, height: THUMB, minWidth: 0, p: 0, borderRadius: "50%" }
                  : { minHeight: 38, borderRadius: "var(--radius-pill)", fontSize: 12 }),
              }}
            >
              {horizontal ? <AddRounded /> : t("app.addImages")}
            </Button>
          </ListItem>
        </List>
        {items.length > 1 && !horizontal && (
          <Typography
            sx={{
              ...labelSx,
              fontSize: 12,
              [TOUCH]: { display: "none" },
              fontWeight: 400,
              px: 1.5,
              py: 1,
              color: "var(--ing-ink-55)",
            }}
          >
            {t("images.reorderHint", { mod: MOD, shift: SHIFT })}
          </Typography>
        )}
      </InsetCard>
    </Box>
  );
}

const ext = (name: string) => (name.includes(".") ? name.split(".").pop()!.slice(0, 4).toUpperCase() : "IMG");

function Row(p: {
  item: Item;
  index: number;
  active: boolean;
  selected: boolean;
  showCheck: boolean;
  dragging: boolean;
  compact: boolean;
  onPointerDown: (e: React.PointerEvent<HTMLElement>) => void;
  onClick: (e: React.MouseEvent) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
}) {
  const { item } = p;
  const t = useT();
  const size = p.compact ? 64 : 48;
  const thumb =
    item.status === "ready" ? (
      <BadgeCanvas item={item} size={size} label={t("images.badgeFor", { name: item.name })} />
    ) : (
      <Box sx={{ width: size, height: size, borderRadius: "var(--ds-radius-media)", display: "grid", placeItems: "center", bgcolor: "var(--ing-panel)" }}>
        {item.status === "loading" ? (
          <CircularProgress size={16} sx={{ color: "var(--ing-res)" }} />
        ) : (
          <ErrorOutlineRounded color="error" fontSize="small" />
        )}
      </Box>
    );
  const number = String(p.index + 1).padStart(2, "0");

  return (
    <ListItem
      data-row-id={item.id}
      disablePadding
      onPointerDown={p.onPointerDown}
      sx={{
        flex: "none",
        width: p.compact ? "auto" : "100%",
        position: "relative",
        borderRadius: "var(--ds-radius-media)",
        touchAction: p.compact ? "pan-x" : "pan-y",
        transition: "transform .16s ease, box-shadow .16s ease",
        ...(p.dragging && { transform: "scale(1.02)", boxShadow: "var(--shadow-overlay)", zIndex: 2 }),
        "&:hover .row-delete": { opacity: 1 },
      }}
    >
      <ListItemButton
        selected={p.selected}
        onClick={p.onClick}
        onKeyDown={p.onKeyDown}
        aria-current={p.active}
        title={item.error ?? t("images.dragToReorder", { name: item.name })}
        sx={{
          gap: p.compact ? 0 : 1.5,
          p: p.compact ? 1 : "8px 32px 8px 0",
          [TOUCH]: { pr: p.compact ? 1 : 6 },
          borderRadius: "var(--ds-radius-media)",
          bgcolor: "transparent",
          border: 0,
          cursor: p.dragging ? "grabbing" : "grab",
          flexDirection: p.compact ? "column" : "row",
          "&:hover, &.Mui-selected, &.Mui-selected:hover": { bgcolor: "transparent" },
          "&:hover [data-drag-handle]": { outline: "2px solid var(--ing-res)" },
        }}
      >
        {!p.compact && (
          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography
              sx={{
                fontFamily: SANS,
                fontWeight: 600,
                fontSize: 14,
                lineHeight: "20px",
                color: "var(--ing-ink)",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
                overflow: "hidden",
                overflowWrap: "anywhere",
              }}
            >
              {item.name.replace(/\.[^.]+$/, "").replace(/([-_.])/g, "$1\u200B")}
            </Typography>
            <Typography
              noWrap
              sx={{
                fontFamily: MONO,
                fontSize: 12,
                mt: 0.5,
                color: item.status === "error" ? "error.main" : "var(--ing-ink-55)",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {item.status === "ready"
                ? `${ext(item.name)} · ${item.width}×${item.height}`
                : item.status === "error"
                  ? item.error
                  : t("images.decoding")}
            </Typography>
          </Box>
        )}
        <Box
          data-drag-handle
          sx={{
            position: "relative",
            flex: "none",
            lineHeight: 0,
            order: -1,
            touchAction: "none",
            borderRadius: "var(--ds-radius-media)",
            "& canvas": { borderRadius: "inherit" },
            outlineOffset: 2,
            outline: p.active ? "2px solid var(--ing-res)" : undefined,
          }}
        >
          {thumb}
          {(p.showCheck || p.compact) && (
            <Checkbox
              size="small"
              checked={p.selected}
              data-no-drag
              icon={<Box sx={{ width: 20, height: 20, borderRadius: "50%", border: "1.5px solid #EEF0E3", bgcolor: "rgba(15,15,15,.55)" }} />}
              checkedIcon={
                <Box sx={{ width: 20, height: 20, borderRadius: "50%", bgcolor: "var(--ing-res)", display: "grid", placeItems: "center" }}>
                  <CheckRounded sx={{ fontSize: 16, color: "var(--ing-on-ink)" }} />
                </Box>
              }
              onClick={(e) => {
                e.stopPropagation();
                select(item.id, "toggle");
              }}
              slotProps={{ input: { "aria-label": t("images.selectOne", { name: item.name }) } }}
              sx={{ position: "absolute", top: 4, right: 4, p: 0.5, [TOUCH]: { top: -4, right: -4, width: 48, height: 48 } }}
            />
          )}
          {p.compact && (
            <Box
              sx={{
                position: "absolute",
                bottom: 4,
                left: 4,
                px: 0.5,
                borderRadius: "var(--radius-pill)",
                fontFamily: MONO,
                fontSize: 12,
                fontWeight: 600,
                lineHeight: "16px",
                bgcolor: "rgba(15,15,15,.84)",
                color: "#EEF0E3",
                border: "1px solid rgba(238,240,227,.3)",
              }}
            >
              {number}
            </Box>
          )}
        </Box>
      </ListItemButton>
      {!p.compact && (
        <IconButton
          className="row-delete"
          size="small"
          aria-label={t("images.remove", { name: item.name })}
          onClick={() => removeItems([item.id])}
          data-no-drag
          sx={{
            position: "absolute",
            top: "50%",
            right: 2,
            transform: "translateY(-50%)",
            width: 30,
            height: 30,
            [TOUCH]: { width: SIZE.touch, height: SIZE.touch },
            borderRadius: "50%",
            color: "var(--ing-ink-55)",
            opacity: { xs: 1, md: p.active ? 0.85 : 0.45 },
            transition: "opacity .15s, background-color .15s, color .15s",
            "&:hover, &:focus-visible": { opacity: 1, bgcolor: "transparent", color: "error.main" },
          }}
        >
          <CloseRounded sx={{ fontSize: 16 }} />
        </IconButton>
      )}
    </ListItem>
  );
}
