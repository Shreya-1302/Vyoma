// ── FOOTER ────────────────────────────────────────────────────────
import React from "react";
import { C } from "../theme";
import type { GoFn } from "../types";

export default function Footer({ go }: GoFn) {
  const socials: [string, string][] = [[" in", C.primary], [" tw", C.secondary], [" ig", C.accent]];
  const linkCols: [string, string[]][] = [
    ["Explore", ["Our Vision", "Ecosystem", "FAQs", "Partners"]],
    ["Company", ["Leadership", "About Us", "Careers", "Contact"]],
  ];
  const contacts: [string, string, string][] = [
    ["📍", C.primary,   "i-Hub, KCG Campus, Ahmedabad"],
    ["📞", C.accent,    "+91 87803 75687"],
    ["✉️", C.secondary, "connect@vyoma.learning"],
  ];

  return (
    <footer style={{ background: C.footBg, padding: "54px 20px 0" }}>
      <div style={{ maxWidth: 1140, margin: "0 auto" }}>
        {/* accent line */}
        <div style={{
          height: 2,
          background: `linear-gradient(90deg,${C.primary},${C.secondary},${C.accent},${C.highlight})`,
          marginBottom: 40, borderRadius: 2,
        }} />

        <div style={{ display: "flex", gap: 40, flexWrap: "wrap", paddingBottom: 44 }}>
          {/* Brand */}
          <div style={{ flex: "0 0 262px", minWidth: 200 }}>
            <div style={{ fontWeight: 900, fontSize: 24, color: "#fff", marginBottom: 4, fontFamily: "'Poppins',sans-serif" }}>VYOMA</div>
            <div style={{ fontSize: 11.5, color: C.footTxt, marginBottom: 14 }}>Learning Systems Pvt. Ltd.</div>
            <p style={{ fontSize: 13, color: C.footTxt, lineHeight: 1.78, maxWidth: 255, marginBottom: 22 }}>
              An education ecosystem integrating academics, skills, and industry exposure to shape the future of learning.
            </p>
            <div style={{ display: "flex", gap: 8 }}>
              {socials.map(([s, col]) => (
                <div key={s} style={{
                  width: 32, height: 32, borderRadius: 8, background: col + "20",
                  border: `1px solid ${col}2e`, display: "flex", alignItems: "center",
                  justifyContent: "center", cursor: "pointer", color: col, fontSize: 10, fontWeight: 800,
                }}>{s}</div>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {linkCols.map(([title, links]) => (
            <div key={title} style={{ flex: 1, minWidth: 110 }}>
              <div style={{ fontWeight: 800, fontSize: 12.5, color: "#fff", marginBottom: 18, letterSpacing: 0.4 }}>{title}</div>
              {links.map(l => (
                <div
                  key={l}
                  style={{ fontSize: 13, color: C.footTxt, marginBottom: 10, cursor: "pointer", transition: "color .15s" }}
                  onMouseOver={e => (e.currentTarget.style.color = C.footHov)}
                  onMouseOut={e => (e.currentTarget.style.color = C.footTxt)}
                >{l}</div>
              ))}
            </div>
          ))}

          {/* Contact */}
          <div style={{ flex: "0 0 252px", minWidth: 200 }}>
            <div style={{ fontWeight: 800, fontSize: 12.5, color: "#fff", marginBottom: 18, letterSpacing: 0.4 }}>Get in Touch</div>
            {contacts.map(([icon, col, text]) => (
              <div key={text} style={{
                background: C.footMid, border: `1px solid ${col}1e`,
                borderLeft: `3px solid ${col}`, borderRadius: 9, padding: "10px 13px",
                marginBottom: 9, display: "flex", alignItems: "center", gap: 9,
              }}>
                <span>{icon}</span>
                <span style={{ fontSize: 12, color: C.footTxt }}>{text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: `1px solid ${C.footBdr}`, padding: "18px 0",
          display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10,
        }}>
          <div style={{ fontSize: 12, color: C.footTxt }}>© 2026 Vyoma Learning Systems Pvt. Ltd. All rights reserved.</div>
          <div style={{ display: "flex", gap: 20 }}>
            {["Privacy Policy", "Terms of Use"].map(l => (
              <span
                key={l}
                style={{ fontSize: 12, color: C.footTxt, cursor: "pointer" }}
                onMouseOver={e => (e.currentTarget.style.color = C.footHov)}
                onMouseOut={e => (e.currentTarget.style.color = C.footTxt)}
              >{l}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
