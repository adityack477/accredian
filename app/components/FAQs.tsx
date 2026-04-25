"use client";
import { useState } from "react";
const cats = ["About the Course","About the Delivery","Miscellaneous"];
const faqs: Record<string,{q:string;a:string}[]> = {
  "About the Course": [
    { q: "What types of corporate training programs does Accredian offer?", a: "Accredian offers programs in Gen-AI Mastery, Product & Innovation, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, and Fintech Innovation — all as fully tailored solutions." },
    { q: "What domain specializations are available?", a: "We specialize across seven key domains: Product & Innovation Hub, Gen-AI Mastery, Leadership Elevation, Tech & Data Insights, Operations Excellence, Digital Enterprise, and Fintech Innovation Lab." },
    { q: "Are programs available for both technical and non-technical teams?", a: "Absolutely. Our programs are designed for Tech Professionals, Non-Tech Professionals, Emerging Professionals, and Senior Professionals with specific learning journeys for each." },
    { q: "Can programs be customised for our company?", a: "Yes. Every program follows our three-step process: Skill Gap Analysis → Customised Training Plan → Flexible Program Delivery, ensuring your team gets exactly what they need." },
  ],
  "About the Delivery": [
    { q: "How are the training sessions delivered?", a: "We offer instructor-led live sessions, self-paced online modules, blended learning, and on-site workshops. The model is selected based on your team's size, schedule, and location." },
    { q: "How long do enterprise training programs typically run?", a: "Program durations range from intensive 2-day workshops to 6-month certifications, designed to match your goals and operational constraints." },
    { q: "What is the batch size for enterprise programs?", a: "We accommodate batches from 10 participants to large cohorts of 500+. Our platform and faculty scale to your requirements without compromising quality." },
  ],
  "Miscellaneous": [
    { q: "Do participants receive a certificate upon completion?", a: "Yes. All participants receive Accredian-certified credentials upon successful completion, shareable on LinkedIn and professional portfolios." },
    { q: "Is there post-training support available?", a: "Yes. We provide post-training mentorship, recorded sessions, resource libraries, and community forums to ensure learning extends beyond the classroom." },
    { q: "How do we measure ROI on training investments?", a: "We provide analytics dashboards, pre/post assessments, and impact reports. Our Proven Impact framework ensures measurable results aligned with your KPIs." },
  ],
};
export default function FAQs() {
  const [cat, setCat] = useState("About the Course");
  const [open, setOpen] = useState<number|null>(0);
  return (
    <section id="faqs" style={{ padding: "80px 0", background: "#fff" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#0066CC", marginBottom: 8 }}>FAQs</p>
          <h2 style={{ fontSize: "clamp(28px,4vw,36px)", fontWeight: 800, color: "#111827", margin: 0 }}>
            Frequently Asked <span style={{ color: "#0066CC" }}>Questions</span>
          </h2>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "200px 1fr", gap: 32 }} className="faq-grid">
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {cats.map(c => (
              <button key={c} onClick={() => { setCat(c); setOpen(0); }}
                style={{ textAlign: "left", padding: "12px 16px", borderRadius: 12, fontSize: 13, fontWeight: 600, border: "none", cursor: "pointer", background: cat===c?"#0066CC":"#F3F4F6", color: cat===c?"#fff":"#374151", transition: "all 0.2s" }}>
                {c}
              </button>
            ))}
            <a href="#contact" style={{ display: "block", marginTop: 8, background: "#0066CC", color: "#fff", padding: "12px 16px", borderRadius: 12, fontSize: 13, fontWeight: 700, textDecoration: "none", textAlign: "center" }}>Enquire Now</a>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {(faqs[cat]||[]).map((f,i) => (
              <div key={i} style={{ border: `2px solid ${open===i?"#0066CC":"#E5E7EB"}`, borderRadius: 14, overflow: "hidden", transition: "border-color 0.2s" }}>
                <button onClick={() => setOpen(open===i?null:i)}
                  style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", background: "#fff", border: "none", cursor: "pointer", textAlign: "left", gap: 12 }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: "#111827" }}>{f.q}</span>
                  <div style={{ width: 28, height: 28, borderRadius: "50%", background: open===i?"#0066CC":"#F3F4F6", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "all 0.2s" }}>
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke={open===i?"#fff":"#374151"} strokeWidth="2.5" style={{ transform: open===i?"rotate(180deg)":"rotate(0)", transition: "transform 0.2s" }}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                    </svg>
                  </div>
                </button>
                {open===i && (
                  <div style={{ padding: "0 20px 16px", background: "#FAFAFA" }}>
                    <div style={{ width: 32, height: 3, background: "#0066CC", borderRadius: 999, marginBottom: 10 }} />
                    <p style={{ fontSize: 14, color: "#4B5563", lineHeight: 1.7, margin: 0 }}>{f.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:640px){.faq-grid{grid-template-columns:1fr !important;}}`}</style>
    </section>
  );
}
