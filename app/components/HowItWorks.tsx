"use client";
const steps = [
  { n: "01", title: "Skill Gap Analysis", desc: "Assess team's skill gaps and identify development opportunities to create a targeted learning roadmap.", d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4", color: "#0066CC", bg: "#EFF6FF" },
  { n: "02", title: "Customised Training Plan", desc: "Create a tailored curriculum addressing organisational goals and individual learning needs precisely.", d: "M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4", color: "#7C3AED", bg: "#F5F3FF" },
  { n: "03", title: "Flexible Program Delivery", desc: "Deliver scalable programs aligned with your team's schedule, pace and organisational needs.", d: "M13 10V3L4 14h7v7l9-11h-7z", color: "#16A34A", bg: "#F0FDF4" },
];
export default function HowItWorks() {
  return (
    <section id="how-it-works" style={{ padding: "80px 0", background: "#F9FAFB" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0066CC", marginBottom: 8 }}>How We Deliver Results That Matter?</p>
          <h2 style={{ fontSize: "clamp(28px,4vw,36px)", fontWeight: 800, color: "#111827", margin: 0 }}>
            A Structured <span style={{ color: "#0066CC" }}>Three-Step Approach</span> to Skill Enablement
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 32, marginBottom: 64 }}>
          {steps.map((s, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
              <div style={{ width: 64, height: 64, borderRadius: 16, background: s.bg, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "transform 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1.1)"}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"}
              >
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke={s.color} strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.d} />
                </svg>
              </div>
              <div style={{ background: "#fff", borderRadius: 20, padding: 28, border: "1px solid #E5E7EB", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", width: "100%", transition: "transform 0.2s, box-shadow 0.2s" }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(0,0,0,0.1)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.05)"; }}
              >
                <div style={{ fontSize: 52, fontWeight: 900, color: "#F3F4F6", lineHeight: 1, marginBottom: 12 }}>{s.n}</div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "#111827", marginBottom: 12, margin: "0 0 12px" }}>{s.title}</h3>
                <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div style={{ borderRadius: 24, padding: "48px 40px", textAlign: "center", color: "#fff", background: "linear-gradient(135deg,#0057B8 0%,#0066CC 60%,#0080FF 100%)" }}>
          <h3 style={{ fontSize: "clamp(22px,3vw,30px)", fontWeight: 800, marginBottom: 12, margin: "0 0 12px" }}>Ready to Transform Your Team?</h3>
          <p style={{ color: "#BFDBFE", marginBottom: 28, maxWidth: 480, margin: "0 auto 28px", fontSize: 15 }}>Join hundreds of enterprises already upskilling their teams with Accredian's expert-led programs.</p>
          <a href="#contact" style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "#fff", color: "#0066CC", fontWeight: 700, padding: "14px 32px", borderRadius: 12, fontSize: 14, textDecoration: "none", boxShadow: "0 4px 16px rgba(0,0,0,0.2)" }}>
            Start Your Journey
            <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
