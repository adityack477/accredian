"use client";
import { useState, useEffect } from "react";

const links = ["Home","Stats","Clients","Accredian Edge","CAT","How It Works","FAQs","Testimonials"];
const hrefs = ["#home","#stats","#partners","#edge","#cat","#how-it-works","#faqs","#testimonials"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, background: "#fff", boxShadow: scrolled ? "0 2px 16px rgba(0,0,0,0.08)" : "0 1px 0 #E5E7EB", transition: "box-shadow 0.3s" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        <a href="#home" style={{ display: "flex", alignItems: "center", gap: 8, textDecoration: "none" }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "#0066CC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <span style={{ color: "#fff", fontWeight: 900, fontSize: 16, lineHeight: 1 }}>A</span>
          </div>
          <span style={{ color: "#0066CC", fontWeight: 800, fontSize: 20, letterSpacing: "-0.02em" }}>accredian</span>
        </a>

        <div style={{ display: "flex", alignItems: "center", gap: 28 }} className="nav-desktop-links">
          {links.map((l, i) => (
            <a key={l} href={hrefs[i]} style={{ fontSize: 13, fontWeight: 500, color: "#4B5563", textDecoration: "none", whiteSpace: "nowrap" }}
              onMouseEnter={e => (e.target as HTMLAnchorElement).style.color = "#0066CC"}
              onMouseLeave={e => (e.target as HTMLAnchorElement).style.color = "#4B5563"}
            >{l}</a>
          ))}
        </div>

        <a href="#contact" style={{ background: "#0066CC", color: "#fff", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 700, textDecoration: "none", whiteSpace: "nowrap" }} className="nav-desktop-cta">
          Enquire Now
        </a>

        <button onClick={() => setOpen(!open)} style={{ display: "none", background: "none", border: "none", cursor: "pointer", padding: 8, flexDirection: "column", gap: 5 }} className="nav-mobile-btn">
          <span style={{ display: "block", width: 22, height: 2, background: "#374151", borderRadius: 2, transition: "transform 0.2s", transform: open ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ display: "block", width: 22, height: 2, background: "#374151", borderRadius: 2, opacity: open ? 0 : 1 }} />
          <span style={{ display: "block", width: 22, height: 2, background: "#374151", borderRadius: 2, transition: "transform 0.2s", transform: open ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </div>

      {open && (
        <div style={{ background: "#fff", borderTop: "1px solid #E5E7EB", padding: "16px 24px 20px" }}>
          {links.map((l, i) => (
            <a key={l} href={hrefs[i]} onClick={() => setOpen(false)} style={{ display: "block", padding: "10px 0", fontSize: 14, fontWeight: 500, color: "#374151", textDecoration: "none", borderBottom: "1px solid #F3F4F6" }}>{l}</a>
          ))}
          <a href="#contact" style={{ display: "block", marginTop: 16, background: "#0066CC", color: "#fff", padding: "12px 20px", borderRadius: 8, fontSize: 14, fontWeight: 700, textDecoration: "none", textAlign: "center" }}>Enquire Now</a>
        </div>
      )}

      <style>{`
        @media (max-width: 1024px) {
          .nav-desktop-links { display: none !important; }
          .nav-desktop-cta { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
