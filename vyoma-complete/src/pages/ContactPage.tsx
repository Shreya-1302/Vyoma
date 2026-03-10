// ── CONTACT PAGE ──────────────────────────────────────────────────
import React, { useState } from "react";
import { C } from "../theme";
import { Btn, Label } from "../components/Atoms";

interface InfoItem {
  i: string;
  l: string;
  v: string;
  c: string;
}

export default function ContactPage() {
  const [sent, setSent] = useState<boolean>(false);
  const [foc, setFoc]   = useState<string>("");

  const info: InfoItem[] = [
    { i: "📍", l: "Our Office", v: "iHub, Ahmedabad, Gujarat, India", c: C.primary   },
    { i: "✉️", l: "Email Us",   v: "connect@vyoma.learning",          c: C.accent    },
    { i: "📞", l: "Call Us",    v: "+91 87803 75687",                  c: C.secondary },
  ];

  const inputStyle = (key: string): React.CSSProperties => ({
    width: "100%", padding: "11px 14px", fontSize: 14,
    border: `1.5px solid ${foc === key ? C.primary : "rgba(17,24,39,0.11)"}`,
    borderRadius: 11, outline: "none",
    background: foc === key ? "rgba(59,130,246,0.05)" : "rgba(255,255,255,0.9)",
    transition: "all .18s", color: C.text,
    boxShadow: foc === key ? `0 0 0 3px ${C.primaryT}` : "none",
  });

  return (
    <section id="Contact" style={{ padding: "90px 20px", background: C.bg }}>
      <div style={{ maxWidth: 1140, margin: "0 auto", display: "flex", gap: 60, flexWrap: "wrap", alignItems: "center" }}>
        {/* Info */}
        <div style={{ flex: 1, minWidth: 265 }}>
          <Label center={false} color={C.secondary}>Connect With Us</Label>
          <h2 style={{
            fontSize: "clamp(26px,3vw,44px)", fontWeight: 900, color: C.text,
            lineHeight: 1.1, marginBottom: 16, fontFamily: "'Poppins',sans-serif",
          }}>
            Ready to <span style={{ color: C.secondary }}>Transform</span><br />Education?
          </h2>
          <p style={{ fontSize: 15, color: C.muted, lineHeight: 1.78, marginBottom: 30, maxWidth: 370 }}>
            Whether you have a question or a partnership proposal, we're ready to talk.
          </p>
          {info.map(x => (
            <div key={x.l} style={{ display: "flex", gap: 13, alignItems: "center", marginBottom: 16 }}>
              <div style={{
                width: 44, height: 44, background: x.c + "12", border: `1.5px solid ${x.c}26`,
                borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 19, flexShrink: 0,
              }}>{x.i}</div>
              <div>
                <div style={{ fontSize: 9, fontWeight: 800, color: x.c, letterSpacing: 1.8, textTransform: "uppercase" }}>{x.l}</div>
                <div style={{ fontSize: 14, color: C.text, fontWeight: 500, marginTop: 2 }}>{x.v}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Form */}
        <div style={{ flex: 1, minWidth: 295 }}>
          <div style={{
            background: C.card, backdropFilter: "blur(22px)",
            border: `1.5px solid rgba(59,130,246,0.14)`, borderRadius: 22, padding: 36,
            boxShadow: `0 14px 52px rgba(59,130,246,0.09)`, position: "relative", overflow: "hidden",
          }}>
            <div style={{
              position: "absolute", top: 0, left: 0, right: 0, height: 4,
              background: `linear-gradient(90deg,${C.primary},${C.secondary},${C.accent},${C.highlight})`,
            }} />

            {sent ? (
              <div style={{ textAlign: "center", padding: "34px 0" }}>
                <div style={{ fontSize: 50, marginBottom: 12 }}>✅</div>
                <h3 style={{ fontSize: 21, fontWeight: 900, color: C.text, marginBottom: 7, fontFamily: "'Poppins',sans-serif" }}>
                  Message Sent!
                </h3>
                <p style={{ color: C.muted, fontSize: 14 }}>We'll get back to you within 24 hours.</p>
                <button
                  onClick={() => setSent(false)}
                  style={{
                    marginTop: 16, background: C.primary, color: "#fff",
                    border: "none", borderRadius: 18, padding: "9px 22px",
                    fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit",
                  }}
                >Send Another</button>
              </div>
            ) : (
              <>
                {[
                  { l: "Full Name", p: "Enter your name", t: "text", k: "name" },
                  { l: "Email Address", p: "name@company.com", t: "email", k: "email" },
                ].map(f => (
                  <div key={f.k} style={{ marginBottom: 16 }}>
                    <label style={{
                      fontSize: 9.5, fontWeight: 800, color: C.muted, letterSpacing: 1.2,
                      textTransform: "uppercase", display: "block", marginBottom: 7,
                    }}>{f.l}</label>
                    <input
                      type={f.t} placeholder={f.p}
                      onFocus={() => setFoc(f.k)} onBlur={() => setFoc("")}
                      style={inputStyle(f.k)}
                    />
                  </div>
                ))}
                <div style={{ marginBottom: 22 }}>
                  <label style={{
                    fontSize: 9.5, fontWeight: 800, color: C.muted, letterSpacing: 1.2,
                    textTransform: "uppercase", display: "block", marginBottom: 7,
                  }}>Your Message</label>
                  <textarea
                    placeholder="How can we help you?" rows={4}
                    onFocus={() => setFoc("msg")} onBlur={() => setFoc("")}
                    style={{ ...inputStyle("msg"), resize: "vertical" }}
                  />
                </div>
                <Btn
                  onClick={() => setSent(true)}
                  s={{ width: "100%", padding: "13px", fontSize: 15, borderRadius: 13, justifyContent: "center" }}
                >
                  Send Message 📨
                </Btn>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
