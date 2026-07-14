"use client";
import { useEffect, useState } from "react";
import { BarChart3, Shield, Cloud, KeyRound, ArrowRight, MessageCircle } from "lucide-react";

const words = ["ERP Solutions", "Cybersecurity", "Accounting Software", "Digital Transformation"];

const floatingCards = [
  { icon: BarChart3, title: "Tally ERP",        sub: "Accounting & ERP",        color: "#34d385" },
  { icon: Shield,    title: "FortiClient EMS",   sub: "Endpoint Security",       color: "#34d385" },
  { icon: Cloud,     title: "Accolyst",          sub: "Business Accounting",     color: "#c9a84c" },
  { icon: KeyRound,  title: "dockFlow",     sub: "Access Management",       color: "#c9a84c" },
];

const positions = [
  { top: "4%",  left: "8%" },
  { top: "28%", left: "52%" },
  { top: "54%", left: "4%" },
  { top: "74%", left: "50%" },
];

export default function Hero() {
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2500);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 40);
    } else {
      setDeleting(false);
      setWordIndex((i) => (i + 1) % words.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, wordIndex]);

  return (
    <section id="home" style={{ position: "relative", minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>

      {/* Background */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/images/11116.png')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(5,16,12,0.85) 0%, rgba(5,16,12,0.60) 50%, rgba(5,16,12,0.80) 100%)" }} />

      {/* Content */}
      <div className="hero-grid" style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "7rem 2rem 3rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center", width: "100%" }}>

        {/* Left */}
        <div>
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(52,211,133,0.08)", border: "1px solid rgba(52,211,133,0.20)", borderRadius: "100px", padding: "6px 16px", marginBottom: "2rem" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#34d385", animation: "pulse-dot 2s ease-in-out infinite" }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.75rem", fontWeight: 400, color: "rgba(224,242,233,0.75)", letterSpacing: "0.08em" }}>
              Kenya&apos;s Premier Technology Partner
            </span>
          </div>

          {/* Headline — FIXED HEIGHT prevents layout shift */}
          <div style={{ position: "relative", height: "clamp(200px, 24vw, 280px)", marginBottom: "1.8rem", overflow: "hidden" }}>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.8rem, 5vw, 4.8rem)", fontWeight: 300, color: "#f0f9f4", lineHeight: 1.12, letterSpacing: "-0.02em", position: "absolute", top: 0, left: 0, right: 0 }}>
              Enterprise
              <br />
              <span style={{ display: "block", height: "1.15em", overflow: "hidden" }}>
                <span style={{ background: "linear-gradient(135deg, #34d385, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  {displayed}
                </span>
                <span style={{ color: "#34d385", WebkitTextFillColor: "#34d385", animation: "blink 1s step-end infinite" }}>|</span>
              </span>
              for Kenya
            </h1>
          </div>

          {/* Description */}
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1rem", fontWeight: 300, color: "rgba(224,242,233,0.65)", lineHeight: 1.85, marginBottom: "2.5rem", maxWidth: "500px", letterSpacing: "0.01em" }}>
            Jolric delivers world-class ERP, accounting, and cybersecurity
            solutions to businesses across Kenya — from growing SMEs to large enterprises.
          </p>

          {/* Buttons */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap", marginBottom: "3rem" }}>
            <button onClick={() => window.open("https://wa.me/254747139366", "_blank")}
              style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "'Outfit', sans-serif", fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.06em", padding: "14px 30px", background: "#34d385", color: "#05100c", border: "none", borderRadius: "4px", cursor: "pointer", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#34d385"; }}>
              <MessageCircle size={16} strokeWidth={2} />
              WhatsApp Us
            </button>
            <a href="#services"
              style={{ display: "flex", alignItems: "center", gap: "10px", fontFamily: "'Outfit', sans-serif", fontSize: "0.85rem", fontWeight: 400, letterSpacing: "0.06em", padding: "14px 30px", background: "transparent", color: "rgba(224,242,233,0.80)", border: "1px solid rgba(224,242,233,0.20)", borderRadius: "4px", textDecoration: "none", transition: "all 0.3s ease" }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "#34d385"; e.currentTarget.style.color = "#34d385"; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(224,242,233,0.20)"; e.currentTarget.style.color = "rgba(224,242,233,0.80)"; }}>
              Explore Solutions
              <ArrowRight size={16} strokeWidth={1.5} />
            </a>
          </div>

          {/* Stats Row */}
          <div style={{ display: "flex", gap: "0", borderTop: "1px solid rgba(52,211,133,0.12)", paddingTop: "2rem" }}>
            {[
              { num: "200+",  label: "Clients Served" },
              { num: "10+",   label: "Years Experience" },
              { num: "99.9%", label: "Uptime SLA" },
            ].map((stat, i) => (
              <div key={stat.label} style={{ flex: 1, paddingRight: "1.5rem", borderRight: i < 2 ? "1px solid rgba(52,211,133,0.10)" : "none", marginRight: i < 2 ? "1.5rem" : "0" }}>
                <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", fontWeight: 300, color: "#34d385", lineHeight: 1, letterSpacing: "-0.02em" }}>
                  {stat.num}
                </div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.68rem", color: "rgba(224,242,233,0.45)", letterSpacing: "0.12em", textTransform: "uppercase", marginTop: "5px" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Floating Cards */}
        <div className="hero-cards" style={{ position: "relative", height: "460px" }}>
          {floatingCards.map((card, i) => {
            const CardIcon = card.icon;
            return (
              <div key={i} style={{ position: "absolute", top: positions[i].top, left: positions[i].left, background: "rgba(8,20,15,0.85)", backdropFilter: "blur(20px)", border: "1px solid rgba(52,211,133,0.15)", borderRadius: "14px", padding: "18px 22px", minWidth: "185px", animation: `float ${3.5 + i * 0.6}s ease-in-out infinite`, animationDelay: `${i * 0.5}s` }}>
                <div style={{ width: "36px", height: "36px", border: "1px solid " + card.color + "30", borderRadius: "8px", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "10px" }}>
                  <CardIcon size={18} color={card.color} strokeWidth={1.5} />
                </div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: "0.90rem", color: "#f0f9f4", letterSpacing: "0.01em" }}>
                  {card.title}
                </div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.70rem", color: card.color, letterSpacing: "0.05em", marginTop: "3px", opacity: 0.85 }}>
                  {card.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{ position: "absolute", bottom: "2rem", left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", gap: "8px", zIndex: 10 }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.60rem", color: "rgba(52,211,133,0.45)", letterSpacing: "0.25em" }}>SCROLL</span>
        <div style={{ width: "1px", height: "40px", background: "linear-gradient(to bottom, rgba(52,211,133,0.50), transparent)", animation: "scrollLine 2s ease-in-out infinite" }} />
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes pulse-dot {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(0.8); }
        }
        @keyframes scrollLine {
          0% { opacity: 1; }
          100% { opacity: 0; }
        }
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; padding-top: 6rem !important; }
          .hero-cards { display: none !important; }
        }
      `}</style>
    </section>
  );
}