// ── NAVBAR ────────────────────────────────────────────────────────
import React, { useState, useEffect } from "react";
import { C, NAV } from "../theme";
import { Btn } from "./Atoms";
import type { GoFn } from "../types";

export default function Navbar({ go }: GoFn) {
  const [sc, setSc] = useState<boolean>(false);

  useEffect(() => {
    const f = () => setSc(window.scrollY > 24);
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 100,
      background: sc ? "rgba(249,250,251,0.97)" : "rgba(249,250,251,0.82)",
      backdropFilter: "blur(20px)",
      borderBottom: `1px solid ${sc ? "rgba(59,130,246,0.14)" : "transparent"}`,
      boxShadow: sc ? `0 2px 24px rgba(59,130,246,0.08)` : "none",
      transition: "all .3s",
    }}>
      {/* shimmer stripe */}
      <div style={{
        height: 3,
        background: `linear-gradient(90deg,${C.primary},${C.secondary},${C.accent},${C.highlight},${C.primary})`,
        backgroundSize: "300% 100%", animation: "shimmer 5s linear infinite",
      }} />

      <div style={{
        maxWidth: 1140, margin: "0 auto", padding: "0 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between", height: 58,
      }}>
        {/* Logo */}
        <div onClick={() => go("Home")} style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 11,
            background: `linear-gradient(135deg,${C.primary},${C.secondary})`,
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "#fff", fontWeight: 900, fontSize: 17,
            boxShadow: `0 4px 14px ${C.primaryG}`,
          }}>V</div>
          <div>
            <div style={{ fontWeight: 900, fontSize: 17, color: C.text, letterSpacing: "-.3px" }}>VYOMA</div>
            <div style={{ fontSize: 8.5, color: C.muted }}>Learning Systems Pvt. Ltd.</div>
          </div>
        </div>

        {/* Links */}
        <div style={{ display: "flex", alignItems: "center", gap: 1 }}>
          {NAV.map(l => <NavLink key={l} label={l} go={go} />)}
          <Btn onClick={() => go("Contact")} s={{ marginLeft: 8, padding: "8px 18px", fontSize: 12.5 }}>
            Get in Touch
          </Btn>
        </div>
      </div>
    </nav>
  );
}

function NavLink({ label, go }: { label: string; go: (id: string) => void }) {
  const [h, setH] = useState<boolean>(false);
  return (
    <button
      onClick={() => go(label)}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: h ? C.primaryT : "none", border: "none", cursor: "pointer",
        padding: "6px 10px", borderRadius: 8, fontSize: 12.5,
        color: h ? C.primary : C.muted, fontWeight: h ? 700 : 500,
        transition: "all .15s", fontFamily: "inherit",
      }}
    >
      {label}
    </button>
  );
}
