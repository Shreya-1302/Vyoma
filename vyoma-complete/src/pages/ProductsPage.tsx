// ── PRODUCTS PAGE ─────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { Label } from "../components/Atoms";

interface Product {
  name: string;
  live: boolean;
  tag: string;
  icon: string;
  accent: string;
  desc: string;
  bullets: string[];
}

export default function ProductsPage() {
  const prods: Product[] = [
    {
      name: "NOVA", live: false, tag: "Classes 9–10", icon: "📚", accent: C.primary,
      desc: "Foundational platform with immersive 3D models, interactive quizzes, and deep performance analysis for Class 9 & 10.",
      bullets: ["Interactive Quizzes", "3D Models", "Progress Analytics"],
    },
    {
      name: "CURIO", live: true, tag: "Classes 11–12 Science", icon: "🧠", accent: C.secondary,
      desc: "AI-powered platform delivering deep conceptual understanding using 3D visualization, smart assessments, and AI tutoring.",
      bullets: ["AI Tutoring", "Smart Assessment", "Visual Learning"],
    },
    {
      name: "VIBE", live: false, tag: "Industry Connect", icon: "🚀", accent: C.accent,
      desc: "Bridges students and industry, connecting learners with SMEs and startups for internships and real-world career exposure.",
      bullets: ["Industry Connect", "Internships", "Startup Exposure"],
    },
  ];

  return (
    <section id="Products" style={{ padding: "90px 20px", background: C.bg }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <Label color={C.secondary}>What We Build</Label>
        <h2 style={{
          fontSize: "clamp(26px,3vw,44px)", fontWeight: 900, color: C.text,
          textAlign: "center", marginBottom: 12, fontFamily: "'Poppins',sans-serif",
        }}>
          The Vyoma <span style={{ color: C.secondary }}>Ecosystem</span>
        </h2>
        <p style={{ fontSize: 15, color: C.muted, textAlign: "center", maxWidth: 510, margin: "0 auto 48px", lineHeight: 1.7 }}>
          From school foundations to industrial readiness — one complete learning lifecycle.
        </p>
        <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
          {prods.map(p => <ProductCard key={p.name} product={p} />)}
        </div>
      </div>
    </section>
  );
}

function ProductCard({ product: p }: { product: Product }) {
  const [h, setH] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        flex: 1, minWidth: 250,
        background: h ? `linear-gradient(160deg,${p.accent}0c,rgba(255,255,255,0.97))` : C.card,
        border: `1.5px solid ${h ? p.accent + "4a" : C.border}`,
        borderTop: `4px solid ${p.accent}`,
        borderRadius: 20, padding: "26px 22px",
        transition: "all .33s cubic-bezier(.4,0,.2,1)",
        transform: h ? "translateY(-8px)" : "none",
        boxShadow: h ? `0 28px 62px ${p.accent}20` : `0 4px 14px rgba(17,24,39,0.05)`,
        display: "flex", flexDirection: "column", cursor: "default",
        position: "relative", overflow: "hidden", backdropFilter: "blur(12px)",
      }}
    >
      {h && (
        <div style={{
          position: "absolute", bottom: -40, right: -40, width: 145, height: 145,
          borderRadius: "50%", background: p.accent + "0c", pointerEvents: "none",
        }} />
      )}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 18 }}>
        <div style={{
          width: 54, height: 54, background: h ? p.accent : p.accent + "18", borderRadius: 15,
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
          transition: "all .28s", transform: h ? "scale(1.1) rotate(-5deg)" : "none",
          boxShadow: h ? `0 6px 22px ${p.accent}32` : "none",
        }}>{p.icon}</div>
        <span style={{
          background: p.live ? p.accent : p.accent + "1e", color: p.live ? "#fff" : C.muted,
          fontSize: 9, fontWeight: 800, letterSpacing: 1.5, padding: "4px 10px",
          borderRadius: 18, textTransform: "uppercase",
        }}>{p.live ? "● LIVE" : "IN DEV"}</span>
      </div>
      <span style={{
        background: p.accent + "12", color: p.accent, fontSize: 9.5, fontWeight: 700,
        letterSpacing: 1.2, padding: "3px 10px", borderRadius: 18, alignSelf: "flex-start",
        marginBottom: 12, textTransform: "uppercase", border: `1px solid ${p.accent}20`,
      }}>{p.tag}</span>
      <h3 style={{ fontSize: 28, fontWeight: 900, color: C.text, marginBottom: 8, fontFamily: "'Poppins',sans-serif" }}>{p.name}</h3>
      <p style={{ fontSize: 13.5, color: C.muted, lineHeight: 1.72, flex: 1, marginBottom: 16 }}>{p.desc}</p>
      <div style={{ borderTop: `1px solid ${p.accent}1e`, paddingTop: 12 }}>
        {p.bullets.map((b, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 5, fontSize: 12.5, color: C.muted }}>
            <span style={{ color: p.accent, fontWeight: 800 }}>✓</span>{b}
          </div>
        ))}
      </div>
    </div>
  );
}
