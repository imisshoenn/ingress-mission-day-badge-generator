import DarkModeRounded from "@mui/icons-material/DarkModeRounded";
import LightModeRounded from "@mui/icons-material/LightModeRounded";
import ContrastRounded from "@mui/icons-material/ContrastRounded";
import { useColorScheme } from "@mui/material/styles";
import { useT } from "../i18n";
import { SegmentedControl } from "./SegmentedControl";

/** Light / System / Dark selector using StyleMoth's flat segmented pill. */
export function ThemeModeSwitch() {
  const { mode, setMode } = useColorScheme();
  const t = useT();
  if (!mode) return null;
  return (
    <SegmentedControl
      aria-label={t("theme.label")}
      size="sm"
      iconOnly
      value={mode}
      onChange={setMode}
      options={[
        { value: "light", "aria-label": t("theme.light"), title: t("theme.light"), label: <LightModeRounded /> },
        { value: "system", "aria-label": t("theme.system"), title: t("theme.system"), label: <ContrastRounded /> },
        { value: "dark", "aria-label": t("theme.dark"), title: t("theme.dark"), label: <DarkModeRounded /> },
      ]}
    />
  );
}
