"use client";
const audiences = [
  { title: "Tech Professionals", desc: "Enhance expertise, embrace advanced tech and stay ahead of the curve.", d: "M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" },
  { title: "Non-Tech Professionals", desc: "Foster digitally, collaborate in tech-integrated work environments.", d: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
  { title: "Emerging Professionals", desc: "Develop powerful skills for each system you encounter and grow faster.", d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" },
  { title: "Senior Professionals", desc: "Strengthen leadership, advance through strategic knowledge and insights.", d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" },
];
export default function SkillEnhancement() {
  return (
    <section id="skill-enhancement" style={{ padding: "80px 0", background: "linear-gradient(135deg,#0057B8 0%,#0066CC 60%,#0080FF 100%)" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }} className="skill-grid">
          <div>
            <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#93C5FD", marginBottom: 12 }}>Who Should Join?</p>
            <h2 style={{ fontSize: "clamp(28px,4vw,40px)", fontWeight: 800, color: "#fff", marginBottom: 20, margin: "0 0 20px" }}>
              Strategic Skill <span style={{ color: "#FDE047" }}>Enhancement</span>
            </h2>
            <p style={{ fontSize: 16, color: "#BFDBFE", lineHeight: 1.7, marginBottom: 32 }}>
              Whether you are just starting out or a seasoned leader, our programs are tailored to meet you where you are.
            </p>
            <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#0066CC", fontWeight: 700, padding: "14px 28px", borderRadius: 10, fontSize: 14, textDecoration: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>
              Get Started Today
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
            </a>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {audiences.map((a, i) => (
              <div key={i} style={{ background: "rgba(255,255,255,0.1)", backdropFilter: "blur(8px)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 16, padding: 20, transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.2)"}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.1)"}
              >
                <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 12, flexShrink: 0 }}>
                  <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="1.8">
                    <path strokeLinecap="round" strokeLinejoin="round" d={a.d} />
                  </svg>
                </div>
                <h3 style={{ fontSize: 13, fontWeight: 700, color: "#fff", marginBottom: 6, margin: "0 0 6px" }}>{a.title}</h3>
                <p style={{ fontSize: 12, color: "#BFDBFE", lineHeight: 1.5, margin: 0 }}>{a.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.skill-grid{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}
