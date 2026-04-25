"use client";
const partners = [
  { name: "Reliance", color: "#0052CC" },
  { name: "HCL", color: "#E31837" },
  { name: "IBM", color: "#1F70C1" },
  { name: "DXC", color: "#FF5C35" },
  { name: "ADP", color: "#D0021B" },
  { name: "Bayer", color: "#10A442" },
];
export default function Partners() {
  return (
    <section id="partners" style={{ padding: "80px 0", background: "#F9FAFB" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0066CC", marginBottom: 8 }}>Our Proven Partnerships</p>
          <h2 style={{ fontSize: "clamp(28px,4vw,36px)", fontWeight: 800, color: "#111827", margin: 0 }}>
            Successful Collaborations With the <span style={{ color: "#0066CC" }}>Industry's Best</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))", gap: 16 }}>
          {partners.map(p => (
            <div key={p.name} style={{ background: "#fff", borderRadius: 14, border: "1px solid #E5E7EB", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 1px 4px rgba(0,0,0,0.04)", cursor: "default" }}>
              <span style={{ fontSize: 22, fontWeight: 900, color: p.color, letterSpacing: "-0.02em" }}>{p.name}</span>
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", color: "#9CA3AF", fontSize: 13, marginTop: 40 }}>
          Trusted by <strong style={{ color: "#374151" }}>500+</strong> enterprises worldwide
        </p>
      </div>
    </section>
  );
}
