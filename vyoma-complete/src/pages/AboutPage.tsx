// ── ABOUT PAGE ────────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { Label } from "../components/Atoms";

interface Feat {
  icon: string;
  lbl: string;
  desc: string;
  no: string;
  accent: string;
}

export default function AboutPage() {
  const feats: Feat[] = [
    { icon: "🧠", lbl: "Critical Thinking",    desc: "Develop advanced problem-solving skills through interactive challenges",   no: "01", accent: C.primary   },
    { icon: "🎮", lbl: "Gamified Experience",   desc: "Make learning fun and engaging through gamification",                     no: "02", accent: C.secondary },
    { icon: "🔭", lbl: "Curiosity Building",    desc: "Spark imagination and drive for continuous learning",                     no: "03", accent: C.accent    },
    { icon: "🔗", lbl: "Industry Connections",  desc: "Bridge the gap between academia and industry",                           no: "04", accent: C.highlight },
    { icon: "🚀", lbl: "Experiential Learning", desc: "Learn by doing with hands-on virtual experiments",                       no: "05", accent: C.primary   },
    { icon: "🤝", lbl: "Teamwork",              desc: "Collaborate on real-world projects in a virtual environment",             no: "06", accent: C.secondary },
  ];

  return (
    <section id="About" style={{ padding: "90px 20px", background: "#fff" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <Label color={C.accent}>How We Teach</Label>
        <h2 style={{
          fontSize: "clamp(26px,3vw,44px)", fontWeight: 900, color: C.text,
          textAlign: "center", marginBottom: 12, lineHeight: 1.1, fontFamily: "'Poppins',sans-serif",
        }}>
          Our Learning <span style={{ color: C.accent }}>Approach</span>
        </h2>
        <p style={{ fontSize: 15, color: C.muted, textAlign: "center", maxWidth: 510, margin: "0 auto 48px", lineHeight: 1.7 }}>
          Six core principles that make VYOMA's approach to education transformative.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(272px,1fr))", gap: 18 }}>
          {feats.map(f => <FeatCard key={f.lbl} feat={f} />)}
        </div>
      </div>
    </section>
  );
}

function FeatCard({ feat: f }: { feat: Feat }) {
  const [h, setH] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        background: h ? `linear-gradient(135deg,${f.accent}0d,rgba(255,255,255,0.98))` : C.card,
        border: `1.5px solid ${h ? f.accent + "44" : C.border}`,
        borderTop: `3px solid ${f.accent}`,
        borderRadius: 16, padding: "22px 20px",
        transition: "all .27s cubic-bezier(.4,0,.2,1)",
        transform: h ? "translateY(-5px)" : "none",
        boxShadow: h ? `0 16px 40px ${f.accent}1e` : `0 2px 8px rgba(17,24,39,0.04)`,
        cursor: "default", backdropFilter: "blur(10px)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
        <div style={{
          width: 46, height: 46, borderRadius: 13,
          background: h ? f.accent : f.accent + "16",
          display: "flex", alignItems: "center", justifyContent: "center", fontSize: 21,
          transition: "all .27s",
          transform: h ? "scale(1.12) rotate(-5deg)" : "none",
          boxShadow: h ? `0 6px 18px ${f.accent}2e` : "none",
        }}>{f.icon}</div>
        <span style={{ fontSize: 12, fontWeight: 800, color: f.accent, opacity: 0.5 }}>#{f.no}</span>
      </div>
      <div style={{ fontWeight: 700, fontSize: 14.5, color: C.text, marginBottom: 5 }}>{f.lbl}</div>
      <div style={{ fontSize: 12.5, color: C.muted, lineHeight: 1.65 }}>{f.desc}</div>
    </div>
  );
}
