// ── PARTNERS PAGE ─────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { Label } from "../components/Atoms";

interface Partner {
  name: string;
  accent: string;
  s: React.CSSProperties;
}

export default function PartnersPage() {
  const pts: Partner[] = [
    { name: "SIP",           accent: C.primary,   s: { fontSize: 20, fontWeight: 900, color: C.primary,   fontFamily: "'Poppins',sans-serif" } },
    { name: "GTU Ventures",  accent: C.secondary, s: { fontSize: 13, fontWeight: 700, color: "#fff",       background: C.secondary, borderRadius: 7, padding: "5px 12px" } },
    { name: "NVIDIA",        accent: C.accent,    s: { fontSize: 19, fontWeight: 900, color: C.text } },
    { name: "#startupindia", accent: C.highlight, s: { fontSize: 12, fontWeight: 700, color: C.muted } },
    { name: "i-Hub",         accent: C.primary,   s: { fontSize: 18, fontWeight: 900, color: C.primary,   fontFamily: "'Poppins',sans-serif" } },
  ];

  return (
    <section id="Partners" style={{ padding: "72px 20px", background: C.bg }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", textAlign: "center" }}>
        <Label color={C.accent}>Trusted By &amp; Partnered With</Label>
        <h2 style={{ fontSize: 34, fontWeight: 900, color: C.text, marginBottom: 38, fontFamily: "'Poppins',sans-serif" }}>
          Our <span style={{ color: C.accent }}>Partners</span>
        </h2>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          {pts.map(p => <PartnerBadge key={p.name} partner={p} />)}
        </div>
      </div>
    </section>
  );
}

function PartnerBadge({ partner: p }: { partner: Partner }) {
  const [h, setH] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        padding: "13px 22px",
        background: h ? p.accent + "0f" : C.card,
        border: `1.5px solid ${h ? p.accent + "42" : C.border}`,
        borderRadius: 13, opacity: h ? 1 : 0.82, transition: "all .22s",
        transform: h ? "scale(1.06) translateY(-3px)" : "scale(1)",
        cursor: "default",
        boxShadow: h ? `0 10px 28px ${p.accent}1c` : "none",
        backdropFilter: "blur(8px)",
      }}
    >
      <span style={p.s}>{p.name}</span>
    </div>
  );
}
