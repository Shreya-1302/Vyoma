// ── HOME PAGE ─────────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { Btn, Stat } from "../components/Atoms";
import { useTyping, useInView } from "../hooks";
import type { GoFn } from "../types";

export default function HomePage({ go }: GoFn) {
  const [ref, inView] = useInView();
  const typed = useTyping(["Learning", "Innovation", "Mastery", "The Future"]);
  const [sh, setSh] = useState<boolean>(false);

  const stats = [
    { n: 3,   suf: "+", lbl: "Products",  c: C.primary   },
    { n: 5,   suf: "+", lbl: "Partners",  c: C.secondary },
    { n: 100, suf: "+", lbl: "Students",  c: C.accent    },
    { n: 2,   suf: "",  lbl: "Live Apps", c: C.highlight },
  ];

  return (
    <section id="Home" style={{
      minHeight: "88vh", display: "flex", alignItems: "center",
      position: "relative", padding: "52px 20px",
      background: "linear-gradient(135deg,#f0f4ff 0%,#faf8ff 50%,#f0faff 100%)",
    }}>
      <div style={{
        maxWidth: 1140, margin: "0 auto", display: "flex", alignItems: "center",
        gap: 56, width: "100%", position: "relative", zIndex: 1, flexWrap: "wrap",
      }}>
        {/* Copy */}
        <div style={{ flex: 1, minWidth: 290, animation: "fadeUp .7s ease both" }}>
          {/* Badge */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 8,
            background: C.primaryT, border: `1px solid rgba(59,130,246,0.22)`,
            borderRadius: 22, padding: "5px 15px", fontSize: 11, color: C.primary,
            fontWeight: 700, marginBottom: 22, letterSpacing: 0.3,
          }}>
            <span style={{
              width: 6, height: 6, borderRadius: "50%", background: C.accent,
              display: "inline-block", animation: "pulse 2s infinite",
            }} />
            Future-Ready Learning Hub
          </div>

          <h1 style={{
            fontSize: "clamp(32px,4vw,58px)", fontWeight: 900, lineHeight: 1.05,
            color: C.text, marginBottom: 22, fontFamily: "'Poppins',sans-serif",
          }}>
            Building the{" "}<span style={{ color: C.primary }}>Future</span>{" "}of<br />
            <span style={{ color: C.secondary }}>{typed}</span>
            <span style={{ color: C.accent, animation: "blink 1s infinite" }}>|</span>
          </h1>

          <p style={{ fontSize: 15.5, color: C.muted, lineHeight: 1.78, marginBottom: 30, maxWidth: 490 }}>
            Vyoma Learning Systems Pvt. Ltd. builds intelligent EdTech ecosystems that bridge
            classrooms and careers through AI and real-world engagements.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Btn onClick={() => go("Products")}>Step into Our World →</Btn>
            <Btn v="ghost" onClick={() => go("About")}>▶ Witness the future</Btn>
          </div>

          {/* Stats */}
          <div ref={ref} style={{
            display: "grid", gridTemplateColumns: "repeat(4,1fr)",
            marginTop: 44, borderTop: `1px solid rgba(17,24,39,0.07)`, paddingTop: 24, gap: 4,
          }}>
            {stats.map(s => (
              <Stat key={s.lbl} n={s.n} suf={s.suf} lbl={s.lbl} trigger={inView} color={s.c} />
            ))}
          </div>
        </div>

        {/* Sphere card */}
        <div style={{ flex: "0 0 348px", display: "flex", justifyContent: "center", animation: "fadeUp .9s ease both" }}>
          <div
            onMouseEnter={() => setSh(true)}
            onMouseLeave={() => setSh(false)}
            style={{
              width: 328, background: C.card, backdropFilter: "blur(22px)",
              border: `1.5px solid ${sh ? "rgba(59,130,246,0.45)" : "rgba(59,130,246,0.14)"}`,
              borderRadius: 28, padding: 34, transition: "all .42s cubic-bezier(.4,0,.2,1)",
              boxShadow: sh ? `0 32px 76px rgba(59,130,246,0.20)` : `0 10px 44px rgba(59,130,246,0.09)`,
              transform: sh ? "scale(1.02)" : "scale(1)", position: "relative", overflow: "hidden",
            }}
          >
            {/* top gradient bar */}
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 4,
              background: `linear-gradient(90deg,${C.primary},${C.secondary},${C.accent},${C.highlight})`,
            }} />
            {/* orbit rings */}
            {[202, 146, 90].map((s, i) => (
              <div key={i} style={{
                position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
                width: s, height: s, borderRadius: "50%",
                border: `1px dashed ${[C.primary, C.secondary, C.accent][i]}2a`,
                animation: `spin ${21 + i * 9}s linear infinite`, pointerEvents: "none",
              }} />
            ))}

            <div style={{ position: "relative", textAlign: "center", paddingTop: 28 }}>
              <div style={{ fontSize: 10, fontWeight: 800, letterSpacing: 3, color: C.primary, marginBottom: 4 }}>VYOMA</div>
              <div style={{ fontSize: 8.5, color: C.muted, letterSpacing: 1, marginBottom: 18 }}>LEARNING SYSTEMS PVT. LTD.</div>
              <div style={{ fontSize: 26, fontWeight: 900, color: C.text, marginBottom: 10, lineHeight: 1.2, fontFamily: "'Poppins',sans-serif" }}>
                The Vyoma<br />Sphere
              </div>
              <div style={{
                display: "inline-block", fontSize: 11, color: C.primary,
                background: C.primaryT, borderRadius: 18, padding: "4px 14px",
                fontWeight: 700, border: `1px solid rgba(59,130,246,0.2)`,
              }}>
                AI Powered Education
              </div>
            </div>

            {/* floating chips */}
            <div style={{
              position: "absolute", top: 28, right: -13, background: C.secondary, color: "#fff",
              borderRadius: 12, padding: "8px 15px", fontWeight: 800, fontSize: 12,
              animation: "floatA 4s ease-in-out infinite", boxShadow: `0 4px 14px ${C.secondaryG}`,
            }}>VIBE</div>
            <div style={{
              position: "absolute", bottom: 72, left: -13, background: C.accent, color: "#fff",
              borderRadius: 12, padding: "8px 15px", fontWeight: 800, fontSize: 12,
              animation: "floatB 5s ease-in-out infinite", boxShadow: `0 4px 14px ${C.accentG}`,
            }}>NOVA</div>
            <div style={{
              position: "absolute", bottom: 22, right: 18, background: "rgba(255,255,255,0.95)",
              border: `1.5px solid ${C.highlightT}`, borderRadius: 11, padding: "7px 12px",
              fontSize: 12, fontWeight: 700, color: C.text,
              animation: "floatA 4.5s ease-in-out .5s infinite", boxShadow: `0 4px 14px ${C.highlightG}`,
            }}>CURIO 🧠</div>
          </div>
        </div>
      </div>
    </section>
  );
}
