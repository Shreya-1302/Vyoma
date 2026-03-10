// ── FAQ PAGE ──────────────────────────────────────────────────────
import React, { useState } from "react";
import { C, ACCENTS } from "../theme";
import { Label } from "../components/Atoms";

interface QA {
  q: string;
  a: string;
}

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(null);

  const qs: QA[] = [
    { q: "What is Vyoma Learning Systems?",      a: "Vyoma Learning Systems Pvt. Ltd. is an EdTech company that builds intelligent learning ecosystems bridging classrooms and careers through AI and real-world engagements." },
    { q: "What products do you offer?",          a: "We offer NOVA (Classes 9–10 foundational learning), CURIO (Classes 11–12 Science AI platform), and VIBE (Industry Connect for internships and startup exposure)." },
    { q: "Who can use the platforms?",           a: "Students from Class 9 to graduation level, educational institutions, and industry partners looking to connect with future talent." },
    { q: "How does AI enhance learning?",        a: "Our AI powers personalized tutoring, smart assessments, adaptive quizzes, deep performance analytics, and immersive 3D learning experiences." },
    { q: "Can institutions partner with Vyoma?", a: "Absolutely. We welcome partnerships with schools, colleges, and industry organizations. Reach out via our contact section to explore collaboration." },
  ];

  return (
    <section id="FAQ" style={{ padding: "90px 20px", background: "#fff" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>
        <Label>Got Questions?</Label>
        <h2 style={{
          fontSize: "clamp(26px,3vw,44px)", fontWeight: 900, color: C.text,
          textAlign: "center", marginBottom: 10, fontFamily: "'Poppins',sans-serif",
        }}>
          Frequently Asked <span style={{ color: C.primary }}>Questions</span>
        </h2>
        <p style={{ fontSize: 14.5, color: C.muted, textAlign: "center", marginBottom: 40 }}>
          Everything you need to know about Vyoma.
        </p>
        <div style={{
          background: C.card, backdropFilter: "blur(16px)", borderRadius: 20,
          border: `1.5px solid ${C.border}`, overflow: "hidden",
          boxShadow: `0 8px 32px rgba(17,24,39,0.06)`,
        }}>
          {qs.map((q, i) => {
            const acc = ACCENTS[i % ACCENTS.length];
            const isO = open === i;
            return (
              <div key={i} style={{ borderBottom: i === qs.length - 1 ? "none" : `1px solid rgba(17,24,39,0.06)` }}>
                <button
                  onClick={() => setOpen(isO ? null : i)}
                  onMouseOver={e => (e.currentTarget.style.background = acc + "0a")}
                  onMouseOut={e => (e.currentTarget.style.background = "none")}
                  style={{
                    width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center",
                    padding: "18px 24px", background: "none", border: "none", cursor: "pointer",
                    textAlign: "left", gap: 14, transition: "background .15s",
                  }}
                >
                  <span style={{ fontSize: 14.5, fontWeight: 600, color: isO ? acc : C.text }}>{q.q}</span>
                  <span style={{
                    width: 26, height: 26, borderRadius: 7,
                    background: isO ? acc : acc + "16",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, color: isO ? "#fff" : acc, fontSize: 15,
                    transition: "all .26s", transform: isO ? "rotate(180deg)" : "none",
                  }}>⌄</span>
                </button>
                {isO && (
                  <div style={{
                    padding: "0 24px 16px", fontSize: 14, color: C.muted, lineHeight: 1.75,
                    borderLeft: `3px solid ${acc}`, marginLeft: 24, animation: "fadeUp .2s ease",
                  }}>{q.a}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
