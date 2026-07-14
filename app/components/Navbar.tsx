"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const progress = document.getElementById("scroll-progress");
      if (progress) {
        const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        progress.style.width = pct + "%";
      }
      const sections = ["home","services","products","stats","testimonials","contact"];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(id);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home",         href: "#home" },
    { label: "Services",     href: "#services" },
    { label: "Products",     href: "#products" },
    { label: "Why Jolric",   href: "#stats" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Contact",      href: "#contact" },
  ];

  return (
    <>
      <div id="scroll-progress" style={{ position: "fixed", top: 0, left: 0, height: "2px", background: "linear-gradient(90deg, #0d6e3e, #34d385, #c9a84c)", zIndex: 9999, width: "0%", transition: "width 0.1s linear" }} />

      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 900,
        transition: "all 0.4s ease",
        padding: scrolled ? "10px 0" : "16px 0",
        background: scrolled ? "rgba(5,16,12,0.96)" : "rgba(5,16,12,0.30)",
        backdropFilter: scrolled ? "blur(24px)" : "blur(8px)",
        borderBottom: scrolled ? "1px solid rgba(52,211,133,0.10)" : "none",
      }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 2rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>

          {/* Logo */}
          <a href="#home" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px" }}>
            <Image
              src="/images/logoJol.jpeg"
              alt="Jolric Logo"
              width={42}
              height={42}
              style={{ borderRadius: "8px", objectFit: "contain" }}
            />
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.3rem", fontWeight: 600, color: "#f0f9f4", letterSpacing: "0.08em", lineHeight: 1 }}>
                JOLRIC
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.50rem", fontWeight: 300, color: "rgba(224,242,233,0.50)", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: "2px" }}>
                Technology Solutions Limited
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="desktop-nav" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a key={link.label} href={link.href}
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.82rem", fontWeight: 400, letterSpacing: "0.05em", textDecoration: "none", color: isActive ? "#34d385" : "rgba(224,242,233,0.70)", transition: "color 0.3s ease", position: "relative", paddingBottom: "4px" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "#34d385"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = isActive ? "#34d385" : "rgba(224,242,233,0.70)"; }}
                >
                  {link.label}
                  {isActive && <span style={{ position: "absolute", bottom: 0, left: 0, width: "100%", height: "1px", background: "#34d385" }} />}
                </a>
              );
            })}

            <button
              onClick={() => window.open("https://wa.me/254747139366", "_blank")}
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.80rem", fontWeight: 500, letterSpacing: "0.08em", color: "#05100c", background: "#34d385", padding: "10px 24px", borderRadius: "4px", border: "none", cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#34d385"; }}
            >
              Get In Touch
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} className="mobile-menu-btn"
            style={{ display: "none", background: "none", border: "1px solid rgba(52,211,133,0.30)", borderRadius: "6px", padding: "8px 10px", cursor: "pointer", flexDirection: "column", gap: "5px" }}>
            <span style={{ display: "block", width: "20px", height: "1.5px", background: "#34d385" }} />
            <span style={{ display: "block", width: "20px", height: "1.5px", background: "#34d385" }} />
            <span style={{ display: "block", width: "20px", height: "1.5px", background: "#34d385" }} />
          </button>
        </div>

        {/* Mobile Menu */}
        {menuOpen && (
          <div style={{ background: "rgba(5,16,12,0.98)", borderTop: "1px solid rgba(52,211,133,0.10)", padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1rem" }}>
            {navLinks.map(link => (
              <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}
                style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1rem", fontWeight: 300, color: "#dff2ea", textDecoration: "none", padding: "0.6rem 0", borderBottom: "1px solid rgba(52,211,133,0.08)", letterSpacing: "0.04em" }}>
                {link.label}
              </a>
            ))}
            <button onClick={() => { window.open("https://wa.me/254747139366", "_blank"); setMenuOpen(false); }}
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", fontWeight: 500, color: "#05100c", background: "#34d385", padding: "12px", borderRadius: "6px", border: "none", cursor: "pointer", marginTop: "0.5rem" }}>
              Get In Touch
            </button>
          </div>
        )}
      </nav>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}