"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.opacity = "0"; el.style.transform = "translateY(28px)";
    setTimeout(() => { el.style.transition = "opacity 0.7s ease, transform 0.7s ease"; el.style.opacity = "1"; el.style.transform = "translateY(0)"; }, 120);
  }, []);

  return (
    <section id="home" style={{ paddingTop: 64, minHeight: "92vh", display: "flex", alignItems: "center", background: "linear-gradient(135deg,#EEF4FF 0%,#F0F7FF 50%,#E8F5FF 100%)" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "64px 24px", width: "100%" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }} className="hero-grid">
          <div ref={ref}>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#EFF6FF", border: "1px solid #DBEAFE", color: "#0066CC", fontSize: 12, fontWeight: 700, padding: "6px 14px", borderRadius: 999, marginBottom: 20 }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#0066CC", display: "inline-block", flexShrink: 0 }} />
              Enterprise Learning Solutions
            </div>
            <h1 style={{ fontSize: "clamp(36px, 5vw, 60px)", fontWeight: 800, lineHeight: 1.1, marginBottom: 24, color: "#111827" }}>
              Next-Gen <span style={{ color: "#0066CC" }}>Expertise</span><br />
              For Your <span style={{ background: "linear-gradient(135deg,#0066CC,#00C48C)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>Enterprise</span>
            </h1>
            <p style={{ fontSize: 18, color: "#4B5563", lineHeight: 1.7, marginBottom: 32, maxWidth: 480 }}>
              Cultivate high-performance teams through expert learning. Tailored programs that drive real business outcomes.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20, marginBottom: 40 }}>
              {["Tailored Solutions", "Industry Insights", "Expert Guidance"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#0066CC", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="3"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 500, color: "#374151" }}>{item}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
              <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#0066CC", color: "#fff", fontWeight: 700, padding: "14px 28px", borderRadius: 10, fontSize: 14, textDecoration: "none", boxShadow: "0 4px 16px rgba(0,102,204,0.3)" }}>
                Enquire Now
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
              </a>
              <a href="#how-it-works" style={{ display: "inline-flex", alignItems: "center", gap: 8, border: "2px solid #0066CC", color: "#0066CC", fontWeight: 700, padding: "12px 28px", borderRadius: 10, fontSize: 14, textDecoration: "none" }}>
                How It Works
              </a>
            </div>
          </div>

          <div style={{ display: "flex", justifyContent: "center", position: "relative" }}>
            {/* Floating stat TL */}
            <div style={{ position: "absolute", top: -16, left: -16, zIndex: 10, background: "#fff", borderRadius: 14, boxShadow: "0 8px 24px rgba(0,0,0,0.1)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, border: "1px solid #EFF6FF" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#0066CC" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div><div style={{ fontWeight: 800, color: "#0066CC", fontSize: 14 }}>10K+</div><div style={{ color: "#9CA3AF", fontSize: 11 }}>Professionals Trained</div></div>
            </div>

            {/* Main card */}
            <div style={{ background: "#fff", borderRadius: 24, boxShadow: "0 20px 60px rgba(0,0,0,0.1)", padding: 32, width: "100%", maxWidth: 360, marginTop: 24 }}>
              <div style={{ marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 96, padding: "0 8px" }}>
                  {[40,65,45,80,55,90,70].map((h,i) => (
                    <div key={i} style={{ flex: 1, borderRadius: "4px 4px 0 0", height: `${h}%`, background: i===5?"#0066CC":i===3?"#60A5FA":"#BFDBFE", transition: "height 0.3s" }} />
                  ))}
                </div>
                <div style={{ display: "flex", padding: "4px 8px 0" }}>
                  {["M","T","W","T","F","S","S"].map((d,i) => (
                    <div key={i} style={{ flex: 1, textAlign: "center", fontSize: 11, color: "#9CA3AF" }}>{d}</div>
                  ))}
                </div>
              </div>
              <div style={{ background: "#EFF6FF", borderRadius: 16, padding: 16 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#374151" }}>Learning Progress</span>
                  <span style={{ fontSize: 12, fontWeight: 800, color: "#0066CC" }}>87%</span>
                </div>
                <div style={{ background: "#BFDBFE", borderRadius: 999, height: 8 }}>
                  <div style={{ width: "87%", height: 8, background: "#0066CC", borderRadius: 999 }} />
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
                  <span style={{ fontSize: 11, color: "#9CA3AF" }}>Courses completed</span>
                  <span style={{ fontSize: 11, fontWeight: 600, color: "#374151" }}>26 / 30</span>
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 16, flexWrap: "wrap" }}>
                {["Gen-AI","Leadership","Data"].map(t => (
                  <span key={t} style={{ fontSize: 12, background: "#EFF6FF", color: "#0066CC", fontWeight: 600, padding: "4px 12px", borderRadius: 999, border: "1px solid #DBEAFE" }}>{t}</span>
                ))}
              </div>
            </div>

            {/* Floating stat BR */}
            <div style={{ position: "absolute", bottom: -16, right: -16, zIndex: 10, background: "#fff", borderRadius: 14, boxShadow: "0 8px 24px rgba(0,0,0,0.1)", padding: "12px 16px", display: "flex", alignItems: "center", gap: 12, border: "1px solid #F0FDF4" }}>
              <div style={{ width: 36, height: 36, borderRadius: 10, background: "#F0FDF4", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#00C48C" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <div><div style={{ fontWeight: 800, color: "#00C48C", fontSize: 14 }}>5K+</div><div style={{ color: "#9CA3AF", fontSize: 11 }}>Active Learners</div></div>
            </div>
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.hero-grid{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}
