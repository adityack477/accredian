"use client";

const socials = [
  { label:"Facebook", d:"M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" },
  { label:"Twitter", d:"M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { label:"LinkedIn", d:"M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
  { label:"Instagram", d:"M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" },
  { label:"YouTube", d:"M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
];

export default function Footer() {
  return (
    <footer style={{ background:"#0A0F1E" }}>
      {/* CTA band */}
      <div style={{ background:"linear-gradient(135deg,#0057B8,#0080FF)", padding:"48px 24px" }}>
        <div style={{ maxWidth:1152, margin:"0 auto", display:"flex", flexWrap:"wrap", alignItems:"center", justifyContent:"space-between", gap:24 }}>
          <div style={{ display:"flex", alignItems:"center", gap:16 }}>
            <div style={{ width:48, height:48, borderRadius:14, background:"rgba(255,255,255,0.2)", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
              <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#fff" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/>
              </svg>
            </div>
            <div>
              <div style={{ color:"#fff", fontWeight:800, fontSize:18, marginBottom:4 }}>Want to Learn More About Our Training Solutions?</div>
              <div style={{ color:"#BFDBFE", fontSize:14 }}>Get Expert Guidance for Your Team's Success</div>
            </div>
          </div>
          <a href="#contact" style={{ flexShrink:0, background:"#fff", color:"#0066CC", fontWeight:700, padding:"12px 28px", borderRadius:12, fontSize:14, textDecoration:"none", boxShadow:"0 4px 16px rgba(0,0,0,0.2)" }}>
            Contact Us →
          </a>
        </div>
      </div>

      {/* Main */}
      <div style={{ maxWidth:1152, margin:"0 auto", padding:"56px 24px 32px" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr", gap:40, marginBottom:48 }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
              <div style={{ width:32, height:32, borderRadius:8, background:"#0066CC", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span style={{ color:"#fff", fontWeight:900, fontSize:16 }}>A</span>
              </div>
              <span style={{ color:"#fff", fontWeight:800, fontSize:20, letterSpacing:"-0.02em" }}>accredian</span>
            </div>
            <p style={{ color:"#9CA3AF", fontSize:14, lineHeight:1.7, maxWidth:280, marginBottom:20 }}>
              Cultivate high-performance enterprise teams through expert-led, tailored learning solutions.
            </p>
            <div style={{ display:"flex", gap:10 }}>
              {socials.map(s => (
                <a key={s.label} href="#" aria-label={s.label}
                  style={{ width:36, height:36, borderRadius:10, background:"rgba(255,255,255,0.08)", display:"flex", alignItems:"center", justifyContent:"center", textDecoration:"none", transition:"background 0.2s" }}
                  onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.background="#0066CC"}
                  onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.background="rgba(255,255,255,0.08)"}
                >
                  <svg width="14" height="14" fill="#9CA3AF" viewBox="0 0 24 24">
                    <path d={s.d}/>
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 style={{ color:"#fff", fontWeight:700, fontSize:14, marginBottom:16, margin:"0 0 16px" }}>Accredian</h4>
            {["About","Blog","Why Accredian"].map(l => (
              <a key={l} href="#" style={{ display:"block", color:"#9CA3AF", fontSize:14, textDecoration:"none", marginBottom:10, transition:"color 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color="#fff"}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color="#9CA3AF"}
              >{l}</a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color:"#fff", fontWeight:700, fontSize:14, marginBottom:16, margin:"0 0 16px" }}>Contact Us</h4>
            <a href="mailto:enterprise@accredian.com" style={{ display:"block", color:"#9CA3AF", fontSize:13, textDecoration:"none", marginBottom:12, transition:"color 0.2s" }}
              onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color="#fff"}
              onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color="#9CA3AF"}
            >enterprise@accredian.com</a>
            <p style={{ color:"#9CA3AF", fontSize:13, lineHeight:1.6, margin:0 }}>4th Floor, 132, Zone-II, MP Nagar, Bhopal, MP 462011</p>
          </div>
        </div>

        {/* Bottom */}
        <div style={{ borderTop:"1px solid rgba(255,255,255,0.08)", paddingTop:24, display:"flex", flexWrap:"wrap", justifyContent:"space-between", alignItems:"center", gap:16 }}>
          <p style={{ color:"#4B5563", fontSize:12, margin:0 }}>
            © {new Date().getFullYear()} Accredian. A Brand of ExcelR Educations Pvt Ltd. All Rights Reserved.
          </p>
          <div style={{ display:"flex", gap:24 }}>
            {["Privacy Policy","Terms of Service","Cookie Policy"].map(item => (
              <a key={item} href="#" style={{ color:"#4B5563", fontSize:12, textDecoration:"none", transition:"color 0.2s" }}
                onMouseEnter={e => (e.currentTarget as HTMLAnchorElement).style.color="#9CA3AF"}
                onMouseLeave={e => (e.currentTarget as HTMLAnchorElement).style.color="#4B5563"}
              >{item}</a>
            ))}
          </div>
        </div>
      </div>
      <style>{`@media(max-width:768px){.footer-grid{grid-template-columns:1fr !important;}}`}</style>
    </footer>
  );
}
