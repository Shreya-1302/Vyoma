// ── TEAM PAGE ─────────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { Btn, Label } from "../components/Atoms";
import type { GoFn } from "../types";

interface Member {
  name: string;
  role: string;
  ini: string;
  color: string;
}

export default function TeamPage({ go }: GoFn) {
  const members: Member[] = [
    { name: "Jesa Kodiyatar",   role: "Founder & CEO",    ini: "JK", color: C.primary   },
    { name: "Muskaan Rughvani", role: "Co-Founder & CBO", ini: "MR", color: C.highlight },
    { name: "Jatin Parmar",     role: "CTO",              ini: "JP", color: C.secondary },
    { name: "Krish Vaghela",    role: "Backend Lead",     ini: "KV", color: C.accent    },
    { name: "Arman Amaliya",    role: "Frontend Lead",    ini: "AA", color: C.primary   },
  ];

  return (
    <section id="Team" style={{ padding: "90px 20px", background: "#fff" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        <div style={{
          display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          flexWrap: "wrap", gap: 18, marginBottom: 46,
        }}>
          <div>
            <Label center={false} color={C.highlight}>The People</Label>
            <h2 style={{
              fontSize: "clamp(26px,3vw,44px)", fontWeight: 900, color: C.text,
              marginBottom: 8, fontFamily: "'Poppins',sans-serif",
            }}>
              Meet Our <span style={{ color: C.highlight }}>Team</span>
            </h2>
            <p style={{ color: C.muted, fontSize: 14.5, maxWidth: 380, lineHeight: 1.65 }}>
              Educators, engineers, and visionaries transforming how the world learns.
            </p>
          </div>
          <Btn v="highlight" onClick={() => go("Contact")}>Join Our Mission</Btn>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(158px,1fr))", gap: 16 }}>
          {members.map(m => <MemberCard key={m.name} member={m} />)}
        </div>
      </div>
    </section>
  );
}

function MemberCard({ member: m }: { member: Member }) {
  const [h, setH] = useState<boolean>(false);
  return (
    <div
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        textAlign: "center", padding: "26px 14px", borderRadius: 18,
        background: h ? `linear-gradient(160deg,${m.color}0f,rgba(255,255,255,0.97))` : C.card,
        border: `1.5px solid ${h ? m.color + "44" : C.border}`,
        borderTop: `3px solid ${m.color}`,
        transition: "all .28s",
        transform: h ? "translateY(-6px)" : "none",
        boxShadow: h ? `0 18px 44px ${m.color}1e` : `0 2px 10px rgba(17,24,39,0.04)`,
        cursor: "default", backdropFilter: "blur(10px)",
      }}
    >
      <div style={{
        width: 66, height: 66, borderRadius: 18,
        background: h ? m.color : m.color + "18",
        border: `2px solid ${h ? m.color : m.color + "2e"}`,
        display: "flex", alignItems: "center", justifyContent: "center",
        margin: "0 auto 12px", fontSize: 20, fontWeight: 900,
        color: h ? "#fff" : m.color, transition: "all .28s",
        boxShadow: h ? `0 0 22px ${m.color}44` : "none",
        fontFamily: "'Poppins',sans-serif",
      }}>{m.ini}</div>
      <div style={{ fontWeight: 700, fontSize: 13.5, color: C.text, marginBottom: 3 }}>{m.name}</div>
      <div style={{ fontSize: 9.5, fontWeight: 700, letterSpacing: 1.5, color: C.muted, textTransform: "uppercase" }}>{m.role}</div>
    </div>
  );
}
