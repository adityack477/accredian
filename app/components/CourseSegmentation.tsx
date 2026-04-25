"use client";
const segments = [
  { title: "Program Specific", desc: "Certificate, Executive, Post Graduate Certificates", grad: "linear-gradient(135deg,#1D4ED8,#1E40AF)", emoji: "🎓" },
  { title: "Industry Specific", desc: "IT, Healthcare, Retail, Education, Consulting, Manufacturing", grad: "linear-gradient(135deg,#7C3AED,#6D28D9)", emoji: "🏭" },
  { title: "Topic Specific", desc: "Machine Learning, Data Science, Analytics, Cybersecurity, Cloud", grad: "linear-gradient(135deg,#4338CA,#3730A3)", emoji: "📚" },
  { title: "Level Specific", desc: "Entry Level, Mid-Career Professionals, Freshers", grad: "linear-gradient(135deg,#0D9488,#0F766E)", emoji: "📊" },
];
export default function CourseSegmentation() {
  return (
    <section id="courses" style={{ padding: "80px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0066CC", marginBottom: 8 }}>Tailored Course Segmentation</p>
          <h2 style={{ fontSize: "clamp(28px,4vw,36px)", fontWeight: 800, color: "#111827", margin: 0 }}>
            Custom-fit Courses for <span style={{ color: "#0066CC" }}>Every Professional Focus</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 24 }}>
          {segments.map((s, i) => (
            <div key={i} style={{ background: s.grad, borderRadius: 20, padding: 28, color: "#fff", position: "relative", overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "0 16px 40px rgba(0,0,0,0.2)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)"; (e.currentTarget as HTMLDivElement).style.boxShadow = "none"; }}
            >
              <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.08)" }} />
              <div style={{ fontSize: 40, marginBottom: 16 }}>{s.emoji}</div>
              <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 10, margin: "0 0 10px" }}>{s.title}</h3>
              <p style={{ fontSize: 13, opacity: 0.8, lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
