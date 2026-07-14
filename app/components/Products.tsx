"use client";
import { useState } from "react";
import { BarChart3, Cloud, BookOpen, Zap, Shield, KeyRound, CheckCircle2, MessageCircle, ChevronRight } from "lucide-react";

const products = [
  {
    id: "tally", icon: BarChart3, name: "Tally ERP", tagline: "The Gold Standard in Business Accounting", category: "ERP & Accounting", color: "#34d385",
    description: "Tally ERP is Kenya's most widely deployed accounting and business management solution. Trusted by thousands of businesses for its reliability, compliance, and powerful feature set that handles everything from basic bookkeeping to complex enterprise operations.",
    highlights: ["KRA & VAT Compliant", "Multi-company Management", "Real-time MIS Reports", "Inventory & Stock Control", "Payroll & HR Module", "Bank Reconciliation"],
    badge: "Most Popular",
  },
  {
    id: "accolyst", icon: Cloud, name: "Accolyst", tagline: "Smart Accounting for Modern Businesses", category: "Business Accounting", color: "#c9a84c",
    description: "Accolyst is a powerful cloud-based accounting platform built for the modern Kenyan SME. With an intuitive interface and automated workflows, your team can manage finances, invoicing, and reporting without complexity.",
    highlights: ["Cloud-Based Access Anywhere", "Automated Invoice Generation", "Multi-Currency Transactions", "Live Bank Feed Sync", "Tax Filing Ready", "Team Collaboration Tools"],
    badge: "Cloud Native",
  },
  {
    id: "atacc", icon: BookOpen, name: "atACC", tagline: "Enterprise Accounting at its Finest", category: "Accounting Suite", color: "#5eb3d6",
    description: "atACC is a comprehensive enterprise accounting suite designed for larger Kenyan organizations with complex financial structures. Built to handle multi-branch operations, cost centres, and deep audit requirements with precision.",
    highlights: ["Multi-Branch Accounting", "Cost Centre Tracking", "Budgeting & Forecasting", "Full Audit Trail", "Custom Financial Reports", "Role-Based User Access"],
    badge: "Enterprise Grade",
  },
  {
    id: "enerpize", icon: Zap, name: "Enerpize ERP", tagline: "Power Your Entire Business from One Platform", category: "Enterprise Resource Planning", color: "#c97b5c",
    description: "Enerpize ERP is a full-scale enterprise resource planning platform that connects every department of your business. From HR and payroll to supply chain and CRM — manage everything in one unified, intelligent system.",
    highlights: ["HR & Payroll Integrated", "Supply Chain Management", "CRM & Sales Pipeline", "Analytics Dashboard", "Purchase & Procurement", "API Integration Ready"],
    badge: "Full ERP Suite",
  },
  {
    id: "forticlient", icon: Shield, name: "FortiClient EMS", tagline: "Fortify Every Endpoint in Your Network", category: "Cybersecurity — Fortinet", color: "#a67fd1",
    description: "FortiClient EMS gives your IT team complete visibility and control over every device connected to your network. Part of the Fortinet Security Fabric, it delivers real-time threat detection, automated response, and centralized policy management.",
    highlights: ["Centralized Endpoint Control", "Real-time Threat Detection", "Fortinet Security Fabric", "Zero Trust Network Access", "Automated Patch Management", "Compliance Reporting"],
    badge: "Fortinet Partner",
  },
  {
    id: "easyidentity", icon: KeyRound, name: "dockFlow", tagline: "The Right Access for the Right People", category: "Identity & Access Management", color: "#d68fa3",
    description: "dockFlow is an enterprise-grade Identity and Access Management solution that puts you in complete control of who can access your systems, data, and applications. Simple to manage, powerful to secure.",
    highlights: ["Single Sign-On (SSO)", "Multi-Factor Authentication", "Role-Based Access Control", "Active Directory Integration", "Full Activity Audit Logs", "Cloud & On-Premise Deploy"],
    badge: "Zero Trust Ready",
  },
];

export default function Products() {
  const [activeTab, setActiveTab] = useState(0);
  const active = products[activeTab];
  const ActiveIcon = active.icon;

  return (
    <section id="products" style={{ position: "relative", padding: "7rem 0", overflow: "hidden" }}>

      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/images/113.png')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,16,12,0.96) 0%, rgba(5,16,12,0.85) 50%, rgba(5,16,12,0.97) 100%)" }} />
      <div className="grid-lines" />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1320px", margin: "0 auto", padding: "0 2.5rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
            <div style={{ width: "28px", height: "1px", background: "#34d385" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.28em", textTransform: "uppercase", color: "#34d385" }}>Deep Dive</span>
            <div style={{ width: "28px", height: "1px", background: "#34d385" }} />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2rem, 3.6vw, 3.2rem)", fontWeight: 300, color: "#f0f9f4", lineHeight: 1.1, marginBottom: "1.1rem", letterSpacing: "-0.02em" }}>
            Our{" "}
            <em style={{ fontStyle: "italic", background: "linear-gradient(135deg, #34d385, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Products
            </em>
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.95rem", fontWeight: 300, color: "rgba(224,242,233,0.58)", maxWidth: "460px", margin: "0 auto", lineHeight: 1.8 }}>
            A curated portfolio of enterprise-grade platforms, engineered for global standards and adapted for Kenyan business.
          </p>
        </div>

        {/* Main Panel */}
        <div className="products-shell" style={{
          display: "grid",
          gridTemplateColumns: "300px 1fr",
          background: "rgba(7,18,14,0.82)",
          backdropFilter: "blur(28px)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0 30px 70px -30px rgba(0,0,0,0.65)",
        }}>

          {/* Left rail - product index */}
          <div className="products-nav" style={{
            borderRight: "1px solid rgba(255,255,255,0.06)",
            padding: "1.6rem 0.9rem",
            display: "flex",
            flexDirection: "column",
            gap: "4px",
            background: "linear-gradient(180deg, rgba(255,255,255,0.02), transparent)",
          }}>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem", letterSpacing: "0.22em", textTransform: "uppercase", color: "rgba(224,242,233,0.35)", padding: "0.4rem 0.9rem 0.9rem" }}>
              Portfolio — 0{products.length}
            </div>
            {products.map((p, i) => {
              const NavIcon = p.icon;
              const isActive = activeTab === i;
              return (
                <button
                  key={i}
                  onClick={() => setActiveTab(i)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    width: "100%",
                    padding: "0.85rem 0.9rem",
                    borderRadius: "12px",
                    border: "none",
                    borderLeft: isActive ? "2px solid " + p.color : "2px solid transparent",
                    background: isActive ? p.color + "12" : "transparent",
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    textAlign: "left",
                  }}
                  onMouseEnter={(e) => { if (!isActive) e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                  onMouseLeave={(e) => { if (!isActive) e.currentTarget.style.background = "transparent"; }}
                >
                  <div style={{
                    width: "34px", height: "34px", borderRadius: "9px", flexShrink: 0,
                    background: isActive ? p.color + "18" : "rgba(255,255,255,0.04)",
                    border: "1px solid " + (isActive ? p.color + "45" : "rgba(255,255,255,0.08)"),
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "all 0.3s ease",
                  }}>
                    <NavIcon size={15} color={isActive ? p.color : "rgba(224,242,233,0.45)"} strokeWidth={1.6} />
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.82rem", fontWeight: isActive ? 500 : 400, color: isActive ? "#f0f9f4" : "rgba(224,242,233,0.55)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                      {p.name}
                    </div>
                  </div>
                  {isActive && <ChevronRight size={14} color={p.color} strokeWidth={2} style={{ flexShrink: 0 }} />}
                </button>
              );
            })}
          </div>

          {/* Right - product detail */}
          <div className="products-detail" style={{ position: "relative", padding: "3rem 3.2rem", overflow: "hidden" }}>

            {/* Watermark icon */}
            <div style={{ position: "absolute", top: "-30px", right: "-10px", opacity: 0.05, pointerEvents: "none" }}>
              <ActiveIcon size={220} color={active.color} strokeWidth={0.6} />
            </div>

            {/* Top row: category + badge + CTA */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", flexWrap: "wrap", gap: "1.2rem", marginBottom: "1.8rem", position: "relative" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "0.7rem" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem", fontWeight: 500, padding: "5px 12px", background: active.color + "12", border: "1px solid " + active.color + "35", borderRadius: "100px", color: active.color, letterSpacing: "0.14em", textTransform: "uppercase" }}>
                    <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: active.color, display: "inline-block" }} />
                    {active.badge}
                  </span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.60rem", letterSpacing: "0.18em", color: "rgba(224,242,233,0.40)", textTransform: "uppercase" }}>
                    {active.category}
                  </span>
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2.6rem", fontWeight: 400, color: "#f0f9f4", letterSpacing: "-0.01em", lineHeight: 1.05 }}>
                  {active.name}
                </h3>
              </div>
              <button onClick={() => window.open("https://wa.me/254747139366", "_blank")}
                style={{ display: "flex", alignItems: "center", gap: "8px", fontFamily: "'Outfit', sans-serif", fontSize: "0.80rem", fontWeight: 500, letterSpacing: "0.05em", padding: "12px 24px", background: "rgba(255,255,255,0.04)", color: "#f0f9f4", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "100px", cursor: "pointer", transition: "all 0.3s", flexShrink: 0 }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = active.color + "70"; e.currentTarget.style.background = active.color + "10"; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; e.currentTarget.style.background = "rgba(255,255,255,0.04)"; }}>
                <MessageCircle size={14} strokeWidth={2} />
                Get a Demo
              </button>
            </div>

            <div style={{ height: "1px", background: "linear-gradient(90deg, " + active.color + "35, transparent)", marginBottom: "2.2rem" }} />

            {/* Body */}
            <div className="product-body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3.5rem", position: "relative" }}>

              {/* Left */}
              <div>
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.2rem", fontStyle: "italic", fontWeight: 300, color: "rgba(224,242,233,0.80)", lineHeight: 1.7, marginBottom: "1.6rem", paddingLeft: "1.1rem", borderLeft: "2px solid " + active.color + "50" }}>
                  {active.tagline}
                </p>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.90rem", fontWeight: 300, color: "rgba(224,242,233,0.58)", lineHeight: 1.9, letterSpacing: "0.01em" }}>
                  {active.description}
                </p>
                <div style={{ marginTop: "2.2rem", display: "flex", gap: "0.9rem", flexWrap: "wrap" }}>
                  <button onClick={() => window.open("https://wa.me/254747139366", "_blank")}
                    style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.80rem", fontWeight: 500, letterSpacing: "0.07em", textTransform: "uppercase", padding: "13px 28px", background: active.color, color: "#05100c", border: "none", borderRadius: "100px", cursor: "pointer", boxShadow: "0 10px 24px -10px " + active.color + "80" }}>
                    Request Pricing
                  </button>
                  <button onClick={() => window.open("https://wa.me/254747139366", "_blank")}
                    style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.80rem", fontWeight: 400, letterSpacing: "0.05em", padding: "13px 26px", background: "transparent", color: "rgba(224,242,233,0.75)", border: "1px solid rgba(255,255,255,0.14)", borderRadius: "100px", cursor: "pointer" }}>
                    Learn More
                  </button>
                </div>
              </div>

              {/* Right */}
              <div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.58rem", letterSpacing: "0.22em", color: "rgba(224,242,233,0.40)", textTransform: "uppercase", marginBottom: "1.3rem" }}>
                  Key Capabilities
                </div>
                <div className="capabilities-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px 20px" }}>
                  {active.highlights.map((h, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
                      <CheckCircle2 size={15} color={active.color} strokeWidth={1.6} style={{ flexShrink: 0, marginTop: "1px" }} />
                      <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.83rem", fontWeight: 300, color: "rgba(224,242,233,0.72)", letterSpacing: "0.01em", lineHeight: 1.4 }}>
                        {h}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>

      <style>{`
        @media (max-width: 900px) {
          .products-shell { grid-template-columns: 1fr !important; }
          .products-nav { flex-direction: row !important; overflow-x: auto; border-right: none !important; border-bottom: 1px solid rgba(255,255,255,0.06); padding: 1rem !important; }
          .products-nav button { flex-shrink: 0; width: auto !important; }
        }
        @media (max-width: 768px) {
          .product-body { grid-template-columns: 1fr !important; gap: 2rem !important; }
          .capabilities-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .products-detail { padding: 2.2rem 1.5rem !important; }
        }
      `}</style>
    </section>
  );
}
