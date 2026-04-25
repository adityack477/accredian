"use client";
const items = [
  { letter: "C", title: "Concept", desc: "Foundational knowledge to build deep domain understanding.", color: "#2563EB", light: "#EFF6FF" },
  { letter: "A", title: "Application", desc: "Practical implementation through real-world exercises and projects.", color: "#0066CC", light: "#EFF6FF" },
  { letter: "T", title: "Tools", desc: "Resources and hands-on experience with industry-leading platforms.", color: "#0891B2", light: "#ECFEFF" },
];
export default function CATFramework() {
  return (
    <section id="cat" style={{ padding: "80px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0066CC", marginBottom: 8 }}>The CAT Framework</p>
          <h2 style={{ fontSize: "clamp(28px,4vw,36px)", fontWeight: 800, color: "#111827", margin: 0 }}>
            Our Proven Approach to <span style={{ color: "#0066CC" }}>Learning Excellence</span>
          </h2>
        </div>
        {/* Circles */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 0, flexWrap: "wrap", marginBottom: 48 }}>
          {items.map((item, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: 176, height: 176, borderRadius: "50%", background: `linear-gradient(135deg,${item.color},${item.color}BB)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "#fff", boxShadow: `0 12px 32px ${item.color}44`, transition: "transform 0.3s", cursor: "default" }}
                onMouseEnter={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1.05)"}
                onMouseLeave={e => (e.currentTarget as HTMLDivElement).style.transform = "scale(1)"}
              >
                <span style={{ fontSize: 52, fontWeight: 900, lineHeight: 1 }}>{item.letter}</span>
                <span style={{ fontSize: 14, fontWeight: 600, opacity: 0.9, marginTop: 4 }}>{item.title}</span>
              </div>
              {i < items.length - 1 && (
                <div style={{ display: "flex", alignItems: "center", margin: "0 -8px", zIndex: 1 }}>
                  <svg width="24" height="24" fill="none" viewBox="0 0 24 24">
                    <path d="M9 18l6-6-6-6" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
          {items.map((item, i) => (
            <div key={i} style={{ background: item.light, borderRadius: 16, padding: 24, border: "1px solid #E5E7EB" }}>
              <div style={{ fontSize: 28, fontWeight: 900, color: item.color, marginBottom: 8 }}>{item.letter} — {item.title}</div>
              <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.6, margin: 0 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
