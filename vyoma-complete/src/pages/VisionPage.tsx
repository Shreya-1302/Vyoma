// ── VISION PAGE ───────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { Label } from "../components/Atoms";

interface Card {
  icon: string;
  sub: string;
  title: string;
  text: string;
  accent: string;
  tint: string;
}

export default function VisionPage() {
  const cards: Card[] = [
    {
      icon: "👁️", sub: "VISION", title: "Vision",
      text: "To revolutionize education through cutting-edge technology and innovative learning solutions that empower every student.",
      accent: C.primary, tint: C.primaryT,
    },
    {
      icon: "🎯", sub: "MISSION", title: "Mission",
      text: "To empower the next generation with tools that inspire curiosity and nurture a love for learning through interactive and engaging technologies.",
      accent: C.secondary, tint: C.secondaryT,
    },
    {
      icon: "❤️", sub: "VALUES", title: "Values",
      text: "Innovation, Excellence, and Student Success drive everything we do at VYOMA. We build with purpose, passion, and people at the center.",
      accent: C.accent, tint: C.accentT,
    },
  ];

  return (
    <section id="Vision" style={{ padding: "90px 20px", background: C.bg }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <Label>Our Foundation</Label>
        <h2 style={{
          fontSize: "clamp(26px,3vw,44px)", fontWeight: 900, color: C.text,
          textAlign: "center", marginBottom: 52, lineHeight: 1.1, fontFamily: "'Poppins',sans-serif",
        }}>
          Vision, Mission &amp; <span style={{ color: C.primary }}>Values</span>
        </h2>
        <div style={{ display: "flex", gap: 22, flexWrap: "wrap" }}>
          {cards.map(c => <VisionCard key={c.title} card={c} />)}
        </div>
      </div>
    </section>
  );
}

function VisionCard({ card: c }: { card: Card }) {
  const [h, setH] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        flex: 1, minWidth: 242,
        background: h ? `linear-gradient(145deg,${c.tint},rgba(255,255,255,0.98))` : C.card,
        backdropFilter: "blur(16px)",
        border: `2px solid ${h ? c.accent + "66" : "rgba(17,24,39,0.07)"}`,
        borderRadius: 20, padding: "34px 28px",
        transition: "all .35s cubic-bezier(.4,0,.2,1)",
        transform: h ? "translateY(-10px) scale(1.02)" : "translateY(0) scale(1)",
        boxShadow: h
          ? `0 28px 60px ${c.accent}28, 0 0 0 1px ${c.accent}18`
          : `0 2px 16px rgba(17,24,39,0.06)`,
        cursor: "default", position: "relative", overflow: "hidden",
      }}
    >
      {/* top accent bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, height: 4,
        background: h ? `linear-gradient(90deg,${c.accent},${c.accent}88)` : "transparent",
        borderRadius: "20px 20px 0 0", transition: "all .35s",
      }} />
      {/* bg glow blob */}
      <div style={{
        position: "absolute", bottom: -40, right: -40, width: 160, height: 160,
        borderRadius: "50%", background: h ? c.accent + "14" : "transparent",
        transition: "all .35s", pointerEvents: "none",
      }} />
      {/* icon */}
      <div style={{
        width: 58, height: 58, borderRadius: 16,
        background: h ? c.accent : c.accent + "18",
        border: `2px solid ${h ? c.accent + "00" : c.accent + "30"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 26, marginBottom: 20, transition: "all .35s",
        transform: h ? "scale(1.12) rotate(-6deg)" : "scale(1) rotate(0deg)",
        boxShadow: h ? `0 8px 24px ${c.accent}40` : "none",
      }}>{c.icon}</div>
      <div style={{
        fontSize: 9.5, fontWeight: 800, letterSpacing: 3,
        color: h ? c.accent : C.muted, marginBottom: 8,
        textTransform: "uppercase", transition: "color .25s",
      }}>{c.sub}</div>
      <h3 style={{
        fontSize: 24, fontWeight: 800, color: C.text,
        marginBottom: 12, fontFamily: "'Poppins',sans-serif", transition: "color .25s",
      }}>{c.title}</h3>
      <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.8, position: "relative", zIndex: 1 }}>
        {c.text}
      </p>
    </div>
  );
}
