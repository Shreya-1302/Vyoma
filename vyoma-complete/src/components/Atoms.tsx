// ── UI ATOMS ──────────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { useCounter } from "../hooks";
import type { BtnProps, LabelProps, StatProps } from "../types";

export function Btn({ children, onClick, v = "primary", s = {} }: BtnProps) {
  const [h, setH] = useState<boolean>(false);
  const base: React.CSSProperties = {
    borderRadius: 30, padding: "11px 26px", fontSize: 14, fontWeight: 700,
    cursor: "pointer", fontFamily: "inherit", transition: "all .2s", border: "none",
    display: "inline-flex", alignItems: "center", gap: 7, letterSpacing: 0.2,
    transform: h ? "translateY(-2px)" : "none", ...s,
  };
  const vs: Record<string, React.CSSProperties> = {
    primary:   { background: C.primary,   color: "#fff", boxShadow: h ? `0 12px 32px ${C.primaryG}`   : `0 4px 16px ${C.primaryG}`,   filter: h ? "brightness(1.1)"  : "none" },
    secondary: { background: C.secondary, color: "#fff", boxShadow: h ? `0 12px 32px ${C.secondaryG}` : `0 4px 16px ${C.secondaryG}`, filter: h ? "brightness(1.1)"  : "none" },
    accent:    { background: C.accent,    color: "#fff", boxShadow: h ? `0 12px 32px ${C.accentG}`    : `0 4px 16px ${C.accentG}`,    filter: h ? "brightness(1.08)" : "none" },
    highlight: { background: C.highlight, color: "#fff", boxShadow: h ? `0 12px 32px ${C.highlightG}` : `0 4px 16px ${C.highlightG}`, filter: h ? "brightness(1.08)" : "none" },
    ghost:     { background: h ? C.primaryT : "transparent", color: C.primary, border: `1.5px solid ${C.primary}`, boxShadow: "none", filter: "none" },
  };
  return (
    <button
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      onClick={onClick}
      style={{ ...base, ...vs[v] }}
    >
      {children}
    </button>
  );
}

export function Label({ children, center = true, color = C.primary }: LabelProps) {
  return (
    <div style={{
      fontSize: 10, fontWeight: 800, letterSpacing: 4, color,
      textTransform: "uppercase", textAlign: center ? "center" : "left", marginBottom: 12,
    }}>
      {children}
    </div>
  );
}

export function Stat({ n, suf, lbl, trigger, color }: StatProps) {
  const val = useCounter(n, 1800, trigger);
  return (
    <div style={{ textAlign: "center", padding: "10px 6px" }}>
      <div style={{ fontSize: 36, fontWeight: 900, color, lineHeight: 1, fontFamily: "'Poppins',sans-serif" }}>
        {val}{suf}
      </div>
      <div style={{ fontSize: 9.5, color: C.muted, marginTop: 5, fontWeight: 700, letterSpacing: 1.8, textTransform: "uppercase" }}>
        {lbl}
      </div>
    </div>
  );
}
