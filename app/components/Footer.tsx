"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ position: "relative", overflow: "hidden", background: "#123420" }}>

      <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)" }} />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "5rem 2rem 3rem" }}>

        <div className="footer-grid" style={{ display: "grid", gridTemplateColumns: "1.8fr 1fr 1fr 1fr", gap: "3rem", marginBottom: "4rem" }}>

          {/* Brand Column */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "1.5rem" }}>

              {/* Logo medallion */}
              <div
                style={{
                  width: "46px",
                  height: "46px",
                  borderRadius: "10px",
                  overflow: "hidden",
                  background: "#f4f1ea",
                  border: "1px solid rgba(255,255,255,0.25)",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
                  flexShrink: 0,
                  position: "relative",
                }}
              >
                <img
                  src="/images/logoJol.jpeg"
                  alt="Jolric logo"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    width: "180%",
                    height: "180%",
                    objectFit: "cover",
                    objectPosition: "center 18%",
                    transform: "translate(-50%, -50%)",
                  }}
                />
              </div>

              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 600, color: "#ffffff", letterSpacing: "0.05em" }}>
                Jolric<span style={{ color: "#c9a84c" }}>.</span>
              </span>
            </div>

            <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", fontWeight: 300, color: "rgba(255,255,255,0.75)", lineHeight: 1.85, marginBottom: "2rem", maxWidth: "300px" }}>
              Kenya&apos;s premier enterprise technology partner. Delivering world-class ERP, accounting, and cybersecurity solutions to businesses across Kenya since 2014.
            </p>

            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
              <button
                onClick={() => window.open("https://wa.me/254747139366", "_blank")}
                style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.30)", borderRadius: "8px", padding: "10px 16px", color: "#ffffff", fontFamily: "'Outfit', sans-serif", fontSize: "0.8rem", fontWeight: 500, cursor: "pointer", transition: "all 0.3s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.16)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                WhatsApp Us
              </button>

              <button
                onClick={() => window.open("mailto:info@jolric.co.ke", "_blank")}
                style={{ display: "flex", alignItems: "center", gap: "8px", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.22)", borderRadius: "8px", padding: "10px 16px", color: "#ffffff", fontFamily: "'Outfit', sans-serif", fontSize: "0.8rem", fontWeight: 500, cursor: "pointer", transition: "all 0.3s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.14)"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                Email Us
              </button>
            </div>
          </div>

          {/* Solutions Column */}
          <div>
            <h4 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a84c", marginBottom: "1.5rem", opacity: 0.9 }}>
              Solutions
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {["Tally ERP", "Accolyst", "atACC", "Enerpize ERP", "FortiClient EMS", "DockFlow"].map((item) => (
                <a key={item} href="#products" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.87rem", fontWeight: 300, color: "rgba(255,255,255,0.75)", textDecoration: "none", transition: "all 0.3s ease", display: "inline-block" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.75)"; e.currentTarget.style.transform = "translateX(0)"; }}>
                  {item}
                </a>
              ))}
            </div>
          </div>

          {/* Company Column */}
          <div>
            <h4 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a84c", marginBottom: "1.5rem", opacity: 0.9 }}>
              Company
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {[
                { label: "About Jolric", href: "#stats" },
                { label: "Our Services", href: "#services" },
                { label: "Why Choose Us", href: "#stats" },
                { label: "Client Stories", href: "#testimonials" },
                { label: "Contact Us", href: "#contact" },
              ].map((item) => (
                <a key={item.label} href={item.href} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.87rem", fontWeight: 300, color: "rgba(255,255,255,0.75)", textDecoration: "none", transition: "all 0.3s ease", display: "inline-block" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.75)"; e.currentTarget.style.transform = "translateX(0)"; }}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Column */}
          <div>
            <h4 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.18em", textTransform: "uppercase", color: "#c9a84c", marginBottom: "1.5rem", opacity: 0.9 }}>
              Contact
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              {[
                { label: "+254 747 139 366", href: "tel:+254747139366" },
                { label: "sales@jolric.co.ke", href: "mailto:info@jolric.co.ke" },
                { label: "Nairobi, Kenya", href: "#" },
                { label: "Mon-Fri, 8am-6pm", href: "#" },
              ].map((item) => (
                <a key={item.label} href={item.href} style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.87rem", fontWeight: 300, color: "rgba(255,255,255,0.75)", textDecoration: "none", transition: "all 0.3s ease", display: "inline-block" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; e.currentTarget.style.transform = "translateX(4px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.75)"; e.currentTarget.style.transform = "translateX(0)"; }}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Divider */}
        <div style={{ height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)", marginBottom: "2rem" }} />

        {/* Bottom Bar */}
        <div className="footer-bottom" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.82rem", fontWeight: 300, color: "rgba(255,255,255,0.55)" }}>
            © {currentYear} Jolric. All rights reserved.
          </div>

          <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.82rem", fontWeight: 300, color: "rgba(255,255,255,0.55)", display: "flex", alignItems: "center", gap: "4px" }}>
            Built and maintained by
            <span style={{ color: "#ffffff", fontWeight: 500, marginLeft: "4px" }}>Techari Digital Solutions</span>
          </div>

          <div style={{ display: "flex", gap: "1.5rem" }}>
            <a href="#" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.78rem", fontWeight: 300, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.3s ease" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.45)"; }}>
              Privacy Policy
            </a>
            <a href="#" style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.78rem", fontWeight: 300, color: "rgba(255,255,255,0.45)", textDecoration: "none", transition: "color 0.3s ease" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = "#ffffff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.45)"; }}>
              Terms of Service
            </a>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-bottom { flex-direction: column; text-align: center; }
        }
      `}</style>

    </footer>
  );
}