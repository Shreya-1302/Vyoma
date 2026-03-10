// ── PALETTE ───────────────────────────────────────────────────────
import type { Palette } from "../types";

export const C: Palette = {
  primary:    "#3B82F6",
  secondary:  "#8B5CF6",
  accent:     "#06B6D4",
  highlight:  "#A78BFA",
  bg:         "#F9FAFB",
  text:       "#111827",
  primaryT:   "rgba(59,130,246,0.10)",
  secondaryT: "rgba(139,92,246,0.10)",
  accentT:    "rgba(6,182,212,0.10)",
  highlightT: "rgba(167,139,250,0.12)",
  primaryG:   "rgba(59,130,246,0.30)",
  secondaryG: "rgba(139,92,246,0.30)",
  accentG:    "rgba(6,182,212,0.28)",
  highlightG: "rgba(167,139,250,0.28)",
  muted:      "#6B7280",
  border:     "rgba(17,24,39,0.08)",
  card:       "rgba(255,255,255,0.90)",
  footBg:     "#111827",
  footMid:    "#1F2937",
  footBdr:    "rgba(255,255,255,0.07)",
  footTxt:    "#9CA3AF",
  footHov:    "#E5E7EB",
};

export const ACCENTS: string[] = [
  C.primary, C.secondary, C.accent, C.highlight, C.primary, C.accent,
];

export const NAV: string[] = [
  "Home","Vision","About","Products","Team","Partners","FAQ","Contact",
];
