import PhotoLibraryRounded from "@mui/icons-material/PhotoLibraryRounded";
import TuneRounded from "@mui/icons-material/TuneRounded";
import TitleRounded from "@mui/icons-material/TitleRounded";
import SettingsRounded from "@mui/icons-material/SettingsRounded";
import Popover from "@mui/material/Popover";
import CheckRounded from "@mui/icons-material/CheckRounded";
import DownloadRounded from "@mui/icons-material/DownloadRounded";
import AddPhotoAlternateRounded from "@mui/icons-material/AddPhotoAlternateRounded";
import Backdrop from "@mui/material/Backdrop";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useColorScheme, useTheme } from "@mui/material/styles";
import { useEffect, useRef, useState } from "react";
import { EditorToolbar } from "./components/EditorToolbar";
import { ImageList } from "./components/ImageList";
import { Inspector, type InspectorTab } from "./components/Inspector";
import { LanguageSwitch } from "./components/LanguageSwitch";
import { labelSx } from "./components/Rule";
import { Stage } from "./components/Stage";
import { ThemeModeSwitch } from "./components/ThemeModeSwitch";
import { Toasts } from "./components/Toasts";
import { InsetCard, Tray } from "./components/Tray";
import { useT } from "./i18n";
import { actions } from "./lib/actions";
import { loadAssets } from "./lib/assets";
import { ACCEPT } from "./lib/decode";
import { exportActive } from "./lib/exporting";
import { addFiles, loadSample, moveActive, removeItems, selectActive, selectAll, selectTemplate, useStore } from "./lib/store";
import { MONO } from "./theme";

const BASE = import.meta.env.BASE_URL;

export default function App() {
  const fileInput = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [tab, setTab] = useState<InspectorTab>("photo");
  const [savedFlash, setSavedFlash] = useState(false);
  const savedTimer = useRef<number | undefined>(undefined);
  const assets = useStore((s) => s.assets);
  const busy = useStore((s) => s.busy);
  const active = useStore(selectActive);
  const activeReady = active?.status === "ready";
  const theme = useTheme();
  // The tab icon follows the theme in use: sunset by day, moonrise at night.
  const { mode, systemMode } = useColorScheme();
  const dark = (mode === "system" ? systemMode : mode) === "dark";
  useEffect(() => {
    document.querySelectorAll<HTMLLinkElement>('link[rel="icon"]').forEach((link) => {
      const png = link.type === "image/png";
      link.href = `${dark ? (png ? "/brand/favicon-48-dark.png" : "/favicon-dark.ico") : png ? "/brand/favicon-48.png" : "/favicon.ico"}?v=4`;
    });
  }, [dark]);
  const t = useT();
  const narrow = useMediaQuery(theme.breakpoints.down("lg"));
  const [expanded, setExpanded] = useState(false);
  const dragStart = useRef<number | null>(null);
  const [settings, setSettings] = useState<HTMLElement | null>(null);
  const [library, setLibrary] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const openTab = (next: InspectorTab) => {
    setTab(next);
    setLibrary(false);
    setCollapsed(false);
  };
  useEffect(() => {
    if (!narrow) {
      setSettings(null);
      setExpanded(false);
      setLibrary(false);
      setCollapsed(false);
    }
  }, [narrow]);

  // Keep the text field and the badge above the on-screen keyboard.
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!narrow || !viewport) return;
    const sync = () => {
      if (viewport.scale === 1) document.documentElement.style.setProperty("--editor-height", viewport.height + "px");
    };
    sync();
    viewport.addEventListener("resize", sync);
    return () => {
      viewport.removeEventListener("resize", sync);
      document.documentElement.style.removeProperty("--editor-height");
    };
  }, [narrow]);

  const browse = () => fileInput.current?.click();
  const download = async () => {
    if (!useStore.getState().rights) openTab("export");
    const ok = await exportActive();
    if (ok) {
      setSavedFlash(true);
      window.clearTimeout(savedTimer.current);
      savedTimer.current = window.setTimeout(() => setSavedFlash(false), 1800);
    }
    return ok;
  };

  useEffect(() => () => window.clearTimeout(savedTimer.current), []);

  // Template, fonts and metadata.
  useEffect(() => {
    loadAssets()
      .then((a) => {
        useStore.setState((s) => ({ assets: a, templateId: a.templates.some((t) => t.id === s.templateId) ? s.templateId : a.templates[0].id }));
        const s = useStore.getState();
        const tpl = selectTemplate(s);
        if (tpl && (s.text.centerY < tpl.text.minY || s.text.centerY > tpl.text.maxY))
          useStore.setState({ text: { ...s.text, centerY: tpl.text.centerY } });
        // https://md.ingress.observer/?sample opens the editor with the sample photo loaded.
        const url = new URL(location.href);
        if (url.searchParams.has("sample")) {
          url.searchParams.delete("sample");
          history.replaceState(null, "", url.pathname + url.search + url.hash);
          if (!s.items.length) void loadSample();
        }
      })
      .catch((e) => setLoadError(e instanceof Error ? e.message : String(e)));
  }, []);

  // Drag & drop anywhere, and paste.
  useEffect(() => {
    let depth = 0;
    const hasFiles = (e: DragEvent) => !!e.dataTransfer && Array.from(e.dataTransfer.types).includes("Files");
    const enter = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth++;
      setDragging(true);
    };
    const over = (e: DragEvent) => {
      if (hasFiles(e)) e.preventDefault();
    };
    const leave = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      depth = Math.max(0, depth - 1);
      if (!depth) setDragging(false);
    };
    const drop = (e: DragEvent) => {
      if (!hasFiles(e)) return;
      e.preventDefault();
      depth = 0;
      setDragging(false);
      void addFiles(e.dataTransfer!.files);
    };
    const paste = (e: ClipboardEvent) => {
      const files = Array.from(e.clipboardData?.files ?? []);
      if (files.length) {
        e.preventDefault();
        void addFiles(files);
      }
    };
    window.addEventListener("dragenter", enter);
    window.addEventListener("dragover", over);
    window.addEventListener("dragleave", leave);
    window.addEventListener("drop", drop);
    window.addEventListener("paste", paste);
    return () => {
      window.removeEventListener("dragenter", enter);
      window.removeEventListener("dragover", over);
      window.removeEventListener("dragleave", leave);
      window.removeEventListener("drop", drop);
      window.removeEventListener("paste", paste);
    };
  }, []);

  // Keyboard shortcuts (ignored while typing).
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      const typing = el && (el.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(el.tagName));
      if (typing && !(el instanceof HTMLInputElement && (el.type === "range" || el.type === "checkbox"))) return;
      if (el?.getAttribute("role") === "slider" && e.key.startsWith("Arrow")) return;
      const mod = e.metaKey || e.ctrlKey;
      const k = e.key;
      let handled = true;
      if (mod && k.toLowerCase() === "z") e.shiftKey ? actions.redo() : actions.undo();
      else if (mod && k.toLowerCase() === "y") actions.redo();
      else if (mod && k.toLowerCase() === "o") browse();
      else if (mod && k.toLowerCase() === "s") void download();
      else if (mod && k.toLowerCase() === "a") selectAll(true);
      else if (mod) handled = false;
      else if (k === "Delete" || k === "Backspace") removeItems([...useStore.getState().selected]);
      else if (e.altKey && k === "ArrowUp") moveActive(-1);
      else if (e.altKey && k === "ArrowDown") moveActive(1);
      else if (k === "ArrowLeft") actions.move(e.shiftKey ? -10 : -1, 0);
      else if (k === "ArrowRight") actions.move(e.shiftKey ? 10 : 1, 0);
      else if (k === "ArrowUp") actions.move(0, e.shiftKey ? -10 : -1);
      else if (k === "ArrowDown") actions.move(0, e.shiftKey ? 10 : 1);
      else if (k === "+" || k === "=") actions.zoom(1.1);
      else if (k === "-" || k === "_") actions.zoom(1 / 1.1);
      else if (k === "[" || k === "{") actions.rotate(e.shiftKey ? -90 : -1);
      else if (k === "]" || k === "}") actions.rotate(e.shiftKey ? 90 : 1);
      else if (k.toLowerCase() === "f") actions.fill();
      else if (k.toLowerCase() === "g") actions.fit();
      else if (k.toLowerCase() === "c") actions.center();
      else if (k.toLowerCase() === "h") actions.flip("h");
      else if (k.toLowerCase() === "v") actions.flip("v");
      else handled = false;
      if (handled) e.preventDefault();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  const showDownload = tab !== "export" || collapsed || library;
  const footer = (
    <Stack
      component="footer"
      direction={narrow ? "column" : "row"}
      spacing={1}
      sx={{
        flex: "none",
        alignItems: { sm: "center" },
        justifyContent: "space-between",
      }}
    >
      <Typography sx={{ ...labelSx, fontSize: 12, lineHeight: "16px", fontWeight: 400 }}>{t("app.trademark")}</Typography>
      <Stack
        direction="row"
        spacing={2}
        sx={{
          alignItems: "center",
          flex: "none",
          "& a": {
            ...labelSx,
            display: "inline-flex",
            alignItems: "center",
            fontSize: 12,
            lineHeight: 1.5,
            color: "var(--ing-ink-75)",
            "&:hover": { color: "var(--ing-res)" },
            "@media (pointer: coarse)": { minHeight: 48, minWidth: 48 },
          },
        }}
      >
        <Link
          href={`https://github.com/imisshoenn/ingress-mission-day-badge-generator/releases/tag/v${__APP_VERSION__}`}
          target="_blank"
          rel="noopener"
          underline="hover"
        >
          v{__APP_VERSION__}
        </Link>
        <Link href="https://github.com/imisshoenn/ingress-mission-day-badge-generator" target="_blank" rel="noopener" underline="hover">
          {t("app.source")}
        </Link>
      </Stack>
    </Stack>
  );

  return (
    <Box className="editor">
      <header className="masthead">
        <img src={BASE + (dark ? "brand/logo-256-dark.webp" : "brand/logo-256.webp")} alt="" width={36} height={36} />
        <h1>
          <span>Ingress Mission Day</span> Badge Generator
        </h1>
        {narrow ? (
          <>
            <IconButton aria-label={t("tab.label")} aria-haspopup="dialog" onClick={(e) => setSettings(e.currentTarget)}>
              <SettingsRounded />
            </IconButton>
            <Popover
              open={!!settings}
              slotProps={{ paper: { sx: { mt: "var(--ds-space-8)" } } }}
              anchorEl={settings}
              onClose={() => setSettings(null)}
              anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
              transformOrigin={{ vertical: "top", horizontal: "right" }}
            >
              <Stack role="dialog" aria-label={t("tab.label")} spacing={2} sx={{ p: 2, width: 320, maxWidth: "calc(100vw - 32px)" }}>
                <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                  {t("app.language")}
                  <LanguageSwitch />
                </Stack>
                <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center" }}>
                  {t("theme.label")}
                  <ThemeModeSwitch />
                </Stack>
                {footer}
              </Stack>
            </Popover>
          </>
        ) : (
          <>
            <LanguageSwitch />
            <ThemeModeSwitch />
          </>
        )}
        {narrow && (
          <IconButton onClick={browse} aria-label={t("app.addImages")}>
            <AddPhotoAlternateRounded />
          </IconButton>
        )}
        <Button
          className="download"
          variant="contained"
          onClick={() => void download()}
          disabled={!showDownload || busy || !activeReady}
          aria-hidden={!showDownload}
          aria-label={t("app.downloadPng")}
        >
          {busy ? <CircularProgress size={16} color="inherit" /> : savedFlash ? <CheckRounded /> : <DownloadRounded />}
          {!narrow && <span>{busy ? t("export.rendering") : savedFlash ? t("toast.savedShort") : t("app.downloadPng")}</span>}
        </Button>
      </header>
      {!assets ? (
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "center", justifyContent: "center", flex: 1 }}>
          {loadError ? (
            <Typography color="error" sx={{ fontFamily: MONO }}>
              {t("app.loadFailed", { error: loadError })}
            </Typography>
          ) : (
            <>
              <CircularProgress size={16} sx={{ color: "var(--ing-res)" }} />
              <Typography sx={labelSx}>{t("app.loading")}</Typography>
            </>
          )}
        </Stack>
      ) : (
        <main className={`workspace${collapsed ? " collapsed" : expanded ? " expanded" : ""}`}>
          {!narrow && (
            <aside className="library">
              <ImageList onAdd={browse} horizontal={false} />
            </aside>
          )}
          <section className="workbench" aria-label={t("app.editor")}>
            <div className="readout">
              <span>{narrow && active?.name}</span>
              <span>512 × 512 PNG</span>
            </div>
            <Stage />
            {activeReady && (!narrow || collapsed || library || tab === "photo") && <EditorToolbar />}
            {!active && (
              <div className="start">
                <Button variant="contained" onClick={browse}>
                  {t("stage.choose")}
                </Button>
                <Button onClick={() => void loadSample()}>{t("stage.trySample")}</Button>
              </div>
            )}
          </section>
          {narrow && (
            <nav className="tools" aria-label={t("tab.label")}>
              <button
                aria-expanded={library && !collapsed}
                onClick={() => {
                  if (library) setCollapsed(!collapsed);
                  else {
                    setLibrary(true);
                    setCollapsed(false);
                  }
                }}
              >
                <PhotoLibraryRounded />
                {t("images.title")}
              </button>
              {(["photo", "text", "export"] as const).map((key) => {
                const selected = !library && tab === key;
                const Icon = { photo: TuneRounded, text: TitleRounded, export: DownloadRounded }[key];
                return (
                  <button key={key} aria-expanded={selected && !collapsed} onClick={() => (selected ? setCollapsed(!collapsed) : openTab(key))}>
                    <Icon />
                    {t(`tab.${key}`)}
                  </button>
                );
              })}
            </nav>
          )}
          <div className="inspector" hidden={collapsed}>
            {narrow && !collapsed && (
              <button
                className="sheet-grip"
                aria-label={t("tab.expand")}
                aria-pressed={expanded}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  dragStart.current = e.clientY;
                }}
                onPointerCancel={() => { dragStart.current = null; }}
                onPointerUp={(e) => {
                  if (dragStart.current === null) return;
                  const dy = e.clientY - dragStart.current;
                  dragStart.current = null;
                  if (dy > 48 && !expanded) setCollapsed(true);
                  else setExpanded(Math.abs(dy) < 12 ? !expanded : dy < 0);
                }}
                onClick={(e) => { if (e.detail === 0) setExpanded(!expanded); }}
              />
            )}
            {!collapsed &&
              (library && narrow ? <ImageList onAdd={browse} horizontal={false} /> : <Inspector tab={tab} onTab={openTab} compact={narrow} />)}
          </div>
        </main>
      )}
      {!narrow && footer}

      <input
        ref={fileInput}
        type="file"
        accept={ACCEPT}
        multiple
        hidden
        onChange={(e) => {
          if (e.target.files) void addFiles(e.target.files);
          e.target.value = "";
        }}
      />

      <Backdrop
        open={dragging}
        sx={{ zIndex: (th) => th.zIndex.modal, pointerEvents: "none", bgcolor: "rgba(15,15,15,.72)", backdropFilter: "blur(6px)" }}
      >
        <Tray sx={{ p: 1.5, maxWidth: 440, mx: 2, borderColor: "var(--ing-res)" }}>
          <InsetCard sx={{ px: 4, py: 4, textAlign: "center", bgcolor: "var(--ing-bg)" }}>
            <Box sx={{ display: "grid", placeItems: "center", my: 1 }}>
              <AddPhotoAlternateRounded sx={{ fontSize: 36, color: "var(--ing-res)" }} />
            </Box>
            <Typography variant="h2" sx={{ mt: 1, fontSize: 24 }}>
              {t("app.dropToAdd")}
            </Typography>
            <Typography sx={{ fontFamily: MONO, fontSize: 12, color: "var(--ing-ink-55)", mt: 1 }}>{t("app.dropFormats")}</Typography>
          </InsetCard>
        </Tray>
      </Backdrop>
      <Toasts />
    </Box>
  );
}
