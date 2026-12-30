import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import type { Check } from "../lib/scene";

export function Checks({ checks }: { checks: Check[] }) {
  if (!checks.length) return null;
  return (
    <Stack spacing={1}>
      {checks.map((c) => (
        <Alert
          key={c.id}
          severity={c.level === "ok" ? "success" : c.level === "warn" ? "warning" : "error"}
          variant="standard"
          sx={{
            fontSize: 14,
            px: 0,
            bgcolor: "transparent",
            color: "var(--ing-ink-75)",
            alignItems: "flex-start",
            overflowWrap: "anywhere",
          }}
        >
          {c.label}
          {c.detail && <div style={{ opacity: 0.85, fontWeight: 400 }}>{c.detail}</div>}
        </Alert>
      ))}
    </Stack>
  );
}
