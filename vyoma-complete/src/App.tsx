// ── APP ROOT ──────────────────────────────────────────────────────
// Single-page scroll layout — each "page" is a full section.
// Navigate via Navbar; all sections scroll on the same page.
import React from "react";
import Navbar   from "./components/Navbar";
import Footer   from "./components/Footer";
import HomePage     from "./pages/HomePage";
import VisionPage   from "./pages/VisionPage";
import AboutPage    from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import TeamPage     from "./pages/TeamPage";
import PartnersPage from "./pages/PartnersPage";
import FAQPage      from "./pages/FAQPage";
import ContactPage  from "./pages/ContactPage";

// ── Load Poppins font ─────────────────────────────────────────────
if (typeof document !== "undefined") {
  const link = document.createElement("link");
  link.rel  = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800;900&display=swap";
  document.head.appendChild(link);
}

// ── Global styles injected once ───────────────────────────────────
const GLOBAL_CSS = `
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html { scroll-behavior: smooth; }
  body { font-family: 'Poppins', system-ui, sans-serif; background: #F9FAFB; }
  input, textarea, button { font-family: inherit; }
  ::placeholder { color: #9CA3AF; }
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #F9FAFB; }
  ::-webkit-scrollbar-thumb { background: #3B82F6; border-radius: 3px; }

  @keyframes blink    { 0%,100%{opacity:1}         50%{opacity:0} }
  @keyframes fadeUp   { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
  @keyframes floatA   { 0%,100%{transform:translateY(0)}           50%{transform:translateY(-14px)} }
  @keyframes floatB   { 0%,100%{transform:translateY(-7px)}        50%{transform:translateY(9px)} }
  @keyframes shimmer  { 0%{background-position:-300% 0}            100%{background-position:300% 0} }
  @keyframes spin     { from{transform:rotate(0deg)}               to{transform:rotate(360deg)} }
  @keyframes pulse    { 0%,100%{opacity:1;transform:scale(1)}       50%{opacity:.5;transform:scale(1.4)} }
`;

export default function App() {
  // Smooth scroll helper passed to all pages that need navigation
  const go = (id: string): void => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div style={{ fontFamily: "'Poppins',system-ui,sans-serif", background: "#F9FAFB", color: "#111827", minHeight: "100vh" }}>
      {/* Inject global CSS */}
      <style>{GLOBAL_CSS}</style>

      {/* ── Sticky Navbar (shared across all pages) ── */}
      <Navbar go={go} />

      {/* ── Main content: each section is its own component/file ── */}
      <main>
        <HomePage     go={go} />   {/* src/pages/HomePage.tsx     */}
        <VisionPage              /> {/* src/pages/VisionPage.tsx   */}
        <AboutPage               /> {/* src/pages/AboutPage.tsx    */}
        <ProductsPage            /> {/* src/pages/ProductsPage.tsx */}
        <TeamPage     go={go}    /> {/* src/pages/TeamPage.tsx     */}
        <PartnersPage            /> {/* src/pages/PartnersPage.tsx */}
        <FAQPage                 /> {/* src/pages/FAQPage.tsx      */}
        <ContactPage             /> {/* src/pages/ContactPage.tsx  */}
      </main>

      {/* ── Footer (shared across all pages) ── */}
      <Footer go={go} />
    </div>
  );
}
