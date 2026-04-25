"use client";
import { useState } from "react";
const testimonials = [
  { company: "ADP", color: "#D0021B", quote: "We would like to thank Accredian for the wonderful support and beautiful journey. The team turned out to be very quality-oriented and the expertise shone throughout the entire process.", person: "L&D Head", role: "Global HR Solutions" },
  { company: "Bayer", color: "#10A442", quote: "Accredian's commitment to excellence is unmatched. They consistently go the extra mile to ensure our needs are met, providing high-quality service every step of the way.", person: "Training Manager", role: "Life Sciences Division" },
  { company: "HCL", color: "#E31837", quote: "The tailored approach to our training needs was outstanding. The programs were deeply relevant to our industry and learner outcomes exceeded our initial expectations significantly.", person: "Chief Learning Officer", role: "Technology Services" },
  { company: "IBM", color: "#1F70C1", quote: "Accredian brought deep expertise and a highly collaborative approach. Their Gen-AI program has transformed how our teams think about AI in day-to-day operations.", person: "VP of Talent", role: "Enterprise Solutions" },
];
export default function Testimonials() {
  const [active, setActive] = useState(0);
  return (
    <section id="testimonials" style={{ padding: "80px 0", background: "#F9FAFB" }}>
      <div style={{ maxWidth: 1152, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0066CC", marginBottom: 8 }}>Testimonials from Our Partners</p>
          <h2 style={{ fontSize: "clamp(28px,4vw,36px)", fontWeight: 800, color: "#111827", margin: 0 }}>
            What Our <span style={{ color: "#0066CC" }}>Clients Are Saying</span>
          </h2>
        </div>
        {/* Pills */}
        <div style={{ display: "flex", justifyContent: "center", gap: 12, marginBottom: 40, flexWrap: "wrap" }}>
          {testimonials.map((t,i) => (
            <button key={i} onClick={() => setActive(i)} style={{ padding: "8px 20px", borderRadius: 999, fontSize: 13, fontWeight: 700, border: `2px solid ${active===i?t.color:"#E5E7EB"}`, background: active===i?t.color:"#fff", color: active===i?"#fff":"#374151", cursor: "pointer", transition: "all 0.2s" }}>
              {t.company}
            </button>
          ))}
        </div>
        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 24 }}>
          {testimonials.map((t,i) => (
            <div key={i} onClick={() => setActive(i)} style={{ background: "#fff", borderRadius: 20, padding: 28, border: `2px solid ${active===i?t.color:"#E5E7EB"}`, cursor: "pointer", transition: "all 0.2s", boxShadow: active===i?"0 12px 32px rgba(0,0,0,0.1)":"0 2px 8px rgba(0,0,0,0.05)", opacity: active===i?1:0.75 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <span style={{ background: t.color, color: "#fff", fontWeight: 900, fontSize: 13, padding: "4px 14px", borderRadius: 8 }}>{t.company}</span>
                <div style={{ display: "flex", gap: 2 }}>
                  {[...Array(5)].map((_,j) => (
                    <svg key={j} width="14" height="14" viewBox="0 0 20 20" fill="#FBBF24"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
                  ))}
                </div>
              </div>
              <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, fontStyle: "italic", marginBottom: 20, margin: "0 0 20px" }}>"{t.quote}"</p>
              <div style={{ display: "flex", alignItems: "center", gap: 10, paddingTop: 16, borderTop: "1px solid #F3F4F6" }}>
                <div style={{ width: 36, height: 36, borderRadius: "50%", background: t.color, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 14, flexShrink: 0 }}>{t.person[0]}</div>
                <div>
                  <div style={{ fontWeight: 600, color: "#111827", fontSize: 13 }}>{t.person}</div>
                  <div style={{ color: "#9CA3AF", fontSize: 11 }}>{t.role}, {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
