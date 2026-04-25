"use client";

export default function Stats() {
  const stats = [
    { value: "10K+", label: "Professionals Trained For Exceptional Career Success", path: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
    { value: "200+", label: "Sessions Delivered With Unmatched Learning Excellence", path: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" },
    { value: "5K+", label: "Active Learners Engaged In Dynamic Courses", path: "M13 10V3L4 14h7v7l9-11h-7z" },
  ];
  return (
    <section id="stats" style={{ padding: "80px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0066CC", marginBottom: 8 }}>Our Track Record</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 36px)", fontWeight: 800, color: "#111827", margin: 0 }}>
            The Numbers Behind Our <span style={{ color: "#0066CC" }}>Success</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 32 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 20, border: "1px solid #E5E7EB", padding: 32, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 12px 32px rgba(0,102,204,0.15)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)"; }}
            >
              <div style={{ width: 64, height: 64, borderRadius: 16, background: "#EFF6FF", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 20px" }}>
                <svg width="28" height="28" fill="none" viewBox="0 0 24 24" stroke="#0066CC" strokeWidth="1.8">
                  <path strokeLinecap="round" strokeLinejoin="round" d={s.path} />
                </svg>
              </div>
              <div style={{ fontSize: 48, fontWeight: 800, color: "#0066CC", marginBottom: 12, lineHeight: 1 }}>{s.value}</div>
              <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.6, margin: 0, maxWidth: 200, marginLeft: "auto", marginRight: "auto" }}>{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
