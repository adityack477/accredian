"use client";
import { useState } from "react";

type FormData = { name:string; email:string; company:string; phone:string; teamSize:string; domain:string; message:string; };

const domains = ["Gen-AI Mastery","Product & Innovation","Leadership Elevation","Tech & Data Insights","Operations Excellence","Digital Enterprise","Fintech Innovation"];
const teamSizes = ["1–10","11–50","51–200","201–500","500+"];

export default function ContactForm() {
  const [form, setForm] = useState<FormData>({ name:"", email:"", company:"", phone:"", teamSize:"", domain:"", message:"" });
  const [status, setStatus] = useState<"idle"|"loading"|"success"|"error">("idle");
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validate = () => {
    const e: Partial<FormData> = {};
    if (!form.name.trim()) e.name = "Required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Valid email required";
    if (!form.company.trim()) e.company = "Required";
    if (!form.teamSize) e.teamSize = "Required";
    if (!form.domain) e.domain = "Required";
    return e;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({}); setStatus("loading");
    try {
      const res = await fetch("/api/leads", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({...form, submittedAt:new Date().toISOString()}) });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setForm({ name:"", email:"", company:"", phone:"", teamSize:"", domain:"", message:"" });
    } catch { setStatus("error"); }
  };

  const inputStyle = (field: keyof FormData) => ({
    width: "100%", padding: "12px 16px", borderRadius: 10, border: `1.5px solid ${errors[field]?"#FCA5A5":"#E5E7EB"}`,
    fontSize: 14, color: "#111827", background: errors[field]?"#FFF5F5":"#fff", outline: "none",
    boxSizing: "border-box" as const, transition: "border-color 0.2s", fontFamily: "inherit",
  });

  const labelStyle = { display:"block" as const, fontSize:12, fontWeight:600 as const, color:"#374151", marginBottom:6 };

  return (
    <section id="contact" style={{ padding:"80px 0", background:"#fff" }}>
      <div style={{ maxWidth:1152, margin:"0 auto", padding:"0 24px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:48, alignItems:"start" }} className="contact-grid">
          {/* Left */}
          <div>
            <p style={{ fontSize:11, fontWeight:700, letterSpacing:"0.1em", textTransform:"uppercase", color:"#0066CC", marginBottom:12 }}>Get In Touch</p>
            <h2 style={{ fontSize:"clamp(28px,4vw,38px)", fontWeight:800, color:"#111827", marginBottom:20, margin:"0 0 20px" }}>
              Want to Learn More About Our <span style={{ color:"#0066CC" }}>Training Solutions?</span>
            </h2>
            <p style={{ fontSize:16, color:"#6B7280", lineHeight:1.7, marginBottom:32 }}>
              Our expert team is ready to help you design the perfect learning journey for your organisation.
            </p>
            {[
              { label:"Email Us", value:"enterprise@accredian.com", d:"M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" },
              { label:"Office", value:"4th Floor, 132, Zone-II, MP Nagar, Bhopal, MP 462011", d:"M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z" },
            ].map((item,i) => (
              <div key={i} style={{ display:"flex", alignItems:"flex-start", gap:16, marginBottom:20 }}>
                <div style={{ width:40, height:40, borderRadius:12, background:"#EFF6FF", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#0066CC" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.d}/>
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize:11, fontWeight:700, color:"#9CA3AF", textTransform:"uppercase", letterSpacing:"0.05em", marginBottom:2 }}>{item.label}</div>
                  <div style={{ fontSize:14, color:"#374151" }}>{item.value}</div>
                </div>
              </div>
            ))}
            <div style={{ display:"flex", flexWrap:"wrap", gap:10, marginTop:24 }}>
              {["10K+ Professionals Trained","200+ Sessions Delivered","Trusted by Top Enterprises"].map(b => (
                <span key={b} style={{ display:"inline-flex", alignItems:"center", gap:6, background:"#EFF6FF", color:"#0066CC", fontSize:12, fontWeight:600, padding:"6px 14px", borderRadius:999, border:"1px solid #DBEAFE" }}>
                  <svg width="12" height="12" viewBox="0 0 20 20" fill="#0066CC"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/></svg>
                  {b}
                </span>
              ))}
            </div>
          </div>

          {/* Right form */}
          <div style={{ background:"#fff", borderRadius:24, border:"1px solid #E5E7EB", boxShadow:"0 8px 40px rgba(0,0,0,0.08)", padding:36 }}>
            {status==="success" ? (
              <div style={{ textAlign:"center", padding:"40px 0" }}>
                <div style={{ width:64, height:64, borderRadius:"50%", background:"#F0FDF4", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 16px" }}>
                  <svg width="32" height="32" fill="none" viewBox="0 0 24 24" stroke="#16A34A" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/></svg>
                </div>
                <h3 style={{ fontSize:22, fontWeight:800, color:"#111827", marginBottom:8 }}>Thank You!</h3>
                <p style={{ fontSize:14, color:"#6B7280", marginBottom:24 }}>Your enquiry has been received. Our team will get back to you within 24 hours.</p>
                <button onClick={() => setStatus("idle")} style={{ color:"#0066CC", fontWeight:600, fontSize:14, background:"none", border:"none", cursor:"pointer" }}>Submit another enquiry →</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <h3 style={{ fontSize:20, fontWeight:800, color:"#111827", marginBottom:24, margin:"0 0 24px" }}>Request Expert Guidance</h3>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }} className="form-grid">
                  <div>
                    <label style={labelStyle}>Full Name *</label>
                    <input style={inputStyle("name")} name="name" value={form.name} placeholder="John Smith"
                      onChange={e => { setForm(p=>({...p,name:e.target.value})); setErrors(p=>({...p,name:undefined})); }}
                      onFocus={e => e.target.style.borderColor="#0066CC"} onBlur={e => e.target.style.borderColor=errors.name?"#FCA5A5":"#E5E7EB"} />
                    {errors.name && <p style={{ fontSize:11, color:"#EF4444", marginTop:4 }}>{errors.name}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}>Work Email *</label>
                    <input style={inputStyle("email")} name="email" type="email" value={form.email} placeholder="john@company.com"
                      onChange={e => { setForm(p=>({...p,email:e.target.value})); setErrors(p=>({...p,email:undefined})); }}
                      onFocus={e => e.target.style.borderColor="#0066CC"} onBlur={e => e.target.style.borderColor=errors.email?"#FCA5A5":"#E5E7EB"} />
                    {errors.email && <p style={{ fontSize:11, color:"#EF4444", marginTop:4 }}>{errors.email}</p>}
                  </div>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }} className="form-grid">
                  <div>
                    <label style={labelStyle}>Company Name *</label>
                    <input style={inputStyle("company")} name="company" value={form.company} placeholder="Acme Corp"
                      onChange={e => { setForm(p=>({...p,company:e.target.value})); setErrors(p=>({...p,company:undefined})); }}
                      onFocus={e => e.target.style.borderColor="#0066CC"} onBlur={e => e.target.style.borderColor=errors.company?"#FCA5A5":"#E5E7EB"} />
                    {errors.company && <p style={{ fontSize:11, color:"#EF4444", marginTop:4 }}>{errors.company}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}>Phone Number</label>
                    <input style={inputStyle("phone")} name="phone" value={form.phone} placeholder="+91 98765 43210"
                      onChange={e => setForm(p=>({...p,phone:e.target.value}))}
                      onFocus={e => e.target.style.borderColor="#0066CC"} onBlur={e => e.target.style.borderColor="#E5E7EB"} />
                  </div>
                </div>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16, marginBottom:16 }} className="form-grid">
                  <div>
                    <label style={labelStyle}>Team Size *</label>
                    <select style={{ ...inputStyle("teamSize"), cursor:"pointer" }} value={form.teamSize}
                      onChange={e => { setForm(p=>({...p,teamSize:e.target.value})); setErrors(p=>({...p,teamSize:undefined})); }}>
                      <option value="">Select size</option>
                      {teamSizes.map(s=><option key={s} value={s}>{s} employees</option>)}
                    </select>
                    {errors.teamSize && <p style={{ fontSize:11, color:"#EF4444", marginTop:4 }}>{errors.teamSize}</p>}
                  </div>
                  <div>
                    <label style={labelStyle}>Domain of Interest *</label>
                    <select style={{ ...inputStyle("domain"), cursor:"pointer" }} value={form.domain}
                      onChange={e => { setForm(p=>({...p,domain:e.target.value})); setErrors(p=>({...p,domain:undefined})); }}>
                      <option value="">Select domain</option>
                      {domains.map(d=><option key={d} value={d}>{d}</option>)}
                    </select>
                    {errors.domain && <p style={{ fontSize:11, color:"#EF4444", marginTop:4 }}>{errors.domain}</p>}
                  </div>
                </div>
                <div style={{ marginBottom:24 }}>
                  <label style={labelStyle}>Additional Message</label>
                  <textarea style={{ ...inputStyle("message"), resize:"none" }} rows={3} value={form.message} placeholder="Tell us about your training goals..."
                    onChange={e => setForm(p=>({...p,message:e.target.value}))}
                    onFocus={e => e.target.style.borderColor="#0066CC"} onBlur={e => e.target.style.borderColor="#E5E7EB"} />
                </div>
                {status==="error" && <div style={{ marginBottom:16, padding:12, background:"#FFF5F5", border:"1px solid #FCA5A5", borderRadius:10, fontSize:13, color:"#DC2626" }}>Something went wrong. Please try again.</div>}
                <button type="submit" disabled={status==="loading"}
                  style={{ width:"100%", padding:"15px", borderRadius:12, border:"none", background:"linear-gradient(135deg,#0057B8,#0080FF)", color:"#fff", fontSize:15, fontWeight:700, cursor:status==="loading"?"not-allowed":"pointer", opacity:status==="loading"?0.7:1, display:"flex", alignItems:"center", justifyContent:"center", gap:8, fontFamily:"inherit" }}>
                  {status==="loading" ? (
                    <><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation:"spin 1s linear infinite" }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>Sending...</>
                  ) : <>Submit Enquiry <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/></svg></>}
                </button>
                <p style={{ textAlign:"center", fontSize:12, color:"#9CA3AF", marginTop:12 }}>We'll respond within 24 hours. Your data is safe with us.</p>
              </form>
            )}
          </div>
        </div>
      </div>
      <style>{`
        @media(max-width:768px){.contact-grid{grid-template-columns:1fr !important;} .form-grid{grid-template-columns:1fr !important;}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
      `}</style>
    </section>
  );
}
