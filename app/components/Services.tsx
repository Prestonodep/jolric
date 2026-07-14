"use client";
import { BarChart3, Cloud, BookOpen, Zap, Shield, KeyRound, ArrowRight, MessageCircle } from "lucide-react";

const services = [
  {
    icon: BarChart3,
    title: "Tally ERP",
    category: "ERP & Accounting",
    description: "Kenya's most trusted ERP solution. Manage accounting, inventory, payroll, and compliance all in one powerful platform built for Kenyan businesses.",
    features: ["GST/VAT Compliant", "Multi-Currency", "Inventory Management", "Payroll Module"],
    gradient: "linear-gradient(145deg, #f7971e 0%, #ff5f6d 100%)",
    glow: "#ff8a3d",
  },
  {
    icon: Cloud,
    title: "Accolyst",
    category: "Business Accounting",
    description: "Modern cloud-based accounting software designed for SMEs. Real-time financial insights, automated invoicing, and seamless bank reconciliation.",
    features: ["Cloud-Based", "Auto Invoicing", "Bank Sync", "Financial Reports"],
    gradient: "linear-gradient(145deg, #7b2ff7 0%, #a855f7 100%)",
    glow: "#9b59f6",
  },
  {
    icon: BookOpen,
    title: "atACC",
    category: "Accounting Suite",
    description: "Comprehensive accounting suite tailored for Kenyan enterprises. Handles complex financial structures with ease and precision.",
    features: ["Multi-Branch", "Cost Centres", "Budget Control", "Audit Trail"],
    gradient: "linear-gradient(145deg, #ec1e63 0%, #ff6f9c 100%)",
    glow: "#ff4f8b",
  },
  {
    icon: Zap,
    title: "Enerpize ERP",
    category: "Enterprise Resource Planning",
    description: "Full-scale ERP built for growing enterprises. Connect every department — HR, finance, supply chain, and operations — in one unified system.",
    features: ["HR Module", "Supply Chain", "CRM Built-in", "Analytics Dashboard"],
    gradient: "linear-gradient(145deg, #3949ab 0%, #6a5acd 100%)",
    glow: "#5c6bc0",
  },
  {
    icon: Shield,
    title: "FortiClient EMS",
    category: "Cybersecurity",
    description: "Centralized endpoint security management by Fortinet. Protect every device across your network with real-time threat detection and automated response.",
    features: ["Endpoint Protection", "Real-time Threats", "Fortinet Fabric", "Compliance Reports"],
    gradient: "linear-gradient(145deg, #1565c0 0%, #2196f3 100%)",
    glow: "#448aff",
  },
  {
    icon: KeyRound,
    title: "dockFlow",
    category: "Identity & Access Management",
    description: "Secure your organization with enterprise-grade identity management. Control who accesses what, when, and from where — effortlessly.",
    features: ["Single Sign-On", "Multi-Factor Auth", "Role-Based Access", "Activity Logs"],
    gradient: "linear-gradient(145deg, #00acc1 0%, #26e0d4 100%)",
    glow: "#26c6da",
  },
];

export default function Services() {
  return (
    <section id="services" style={{ position: "relative", padding: "5.5rem 0 6rem", overflow: "hidden" }}>

      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/images/111.png')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,16,12,0.95) 0%, rgba(5,16,12,0.85) 50%, rgba(5,16,12,0.96) 100%)" }} />
      <div className="grid-lines" />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "0 2.5rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.2rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "0.9rem" }}>
            <div style={{ width: "28px", height: "1px", background: "#34d385" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#34d385" }}>
              What We Offer
            </span>
            <div style={{ width: "28px", height: "1px", background: "#34d385" }} />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.9rem, 3.2vw, 2.9rem)", fontWeight: 300, color: "#f0f9f4", lineHeight: 1.1, marginBottom: "0.9rem", letterSpacing: "-0.02em" }}>
            Solutions Built for{" "}
            <em style={{ fontStyle: "italic", background: "linear-gradient(135deg, #34d385, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Modern Enterprise
            </em>
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.92rem", fontWeight: 300, color: "rgba(224,242,233,0.60)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.7, letterSpacing: "0.01em" }}>
            From ERP implementation to enterprise cybersecurity — technology that transforms how Kenyan businesses operate.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="services-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.6rem" }}>
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <div key={i}
                className="service-card"
                style={{
                  background: service.gradient,
                  borderRadius: "20px",
                  padding: "2rem 1.9rem",
                  cursor: "pointer",
                  position: "relative",
                  overflow: "hidden",
                  boxShadow: `0 20px 40px -18px ${service.glow}88, 0 4px 14px rgba(0,0,0,0.25)`,
                  transition: "transform 0.35s ease, box-shadow 0.35s ease",
                }}
              >
                {/* Soft sheen overlay */}
                <div style={{ position: "absolute", top: "-60%", left: "-20%", width: "160%", height: "160%", background: "radial-gradient(circle at 30% 20%, rgba(255,255,255,0.20) 0%, transparent 55%)", pointerEvents: "none" }} />

                {/* Number tag */}
                <div style={{ position: "absolute", top: "1.6rem", right: "1.8rem", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.15em", color: "rgba(255,255,255,0.55)" }}>
                  0{i + 1}
                </div>

                {/* Icon badge */}
                <div style={{
                  width: "50px", height: "50px", borderRadius: "14px",
                  background: "rgba(255,255,255,0.16)",
                  backdropFilter: "blur(6px)",
                  border: "1px solid rgba(255,255,255,0.25)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                  marginBottom: "1.5rem",
                  boxShadow: "0 6px 14px rgba(0,0,0,0.15)",
                }}>
                  <Icon size={22} color="#ffffff" strokeWidth={1.6} />
                </div>

                {/* Category */}
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.60rem", letterSpacing: "0.20em", textTransform: "uppercase", color: "rgba(255,255,255,0.80)", marginBottom: "0.55rem" }}>
                  {service.category}
                </div>

                {/* Title */}
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 500, color: "#ffffff", marginBottom: "0.8rem", letterSpacing: "-0.01em", lineHeight: 1.2 }}>
                  {service.title}
                </h3>

                {/* Description */}
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.83rem", fontWeight: 300, color: "rgba(255,255,255,0.85)", lineHeight: 1.75, marginBottom: "1.4rem", letterSpacing: "0.01em" }}>
                  {service.description}
                </p>

                {/* Features */}
                <div style={{ display: "flex", flexDirection: "column", gap: "7px", marginBottom: "1.5rem" }}>
                  {service.features.map((f, j) => (
                    <div key={j} style={{ display: "flex", alignItems: "center", gap: "9px" }}>
                      <div style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#ffffff", flexShrink: 0, opacity: 0.9 }} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.78rem", fontWeight: 400, color: "rgba(255,255,255,0.90)", letterSpacing: "0.02em" }}>
                        {f}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Learn More */}
                <div style={{ display: "flex", alignItems: "center", gap: "8px", color: "#ffffff" }}>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.76rem", fontWeight: 600, letterSpacing: "0.06em", textTransform: "uppercase" }}>
                    Learn More
                  </span>
                  <ArrowRight size={13} strokeWidth={2} />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: "3.8rem" }}>
          <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem", fontWeight: 300, fontStyle: "italic", color: "rgba(224,242,233,0.50)", marginBottom: "1.6rem" }}>
            Not sure which solution fits your business?
          </p>
          <button
            onClick={() => window.open("https://wa.me/254747139366", "_blank")}
            style={{ display: "inline-flex", alignItems: "center", gap: "10px", background: "transparent", color: "#34d385", border: "1px solid rgba(52,211,133,0.35)", borderRadius: "4px", padding: "13px 34px", fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: "0.82rem", letterSpacing: "0.10em", textTransform: "uppercase", cursor: "pointer", transition: "all 0.3s ease" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(52,211,133,0.08)"; e.currentTarget.style.borderColor = "#34d385"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.borderColor = "rgba(52,211,133,0.35)"; }}
          >
            <MessageCircle size={16} strokeWidth={1.5} />
            Speak with an Expert
          </button>
        </div>
      </div>

      <style>{`
        .service-card:hover {
          transform: translateY(-6px);
        }
        @media (max-width: 1024px) { .services-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { .services-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
