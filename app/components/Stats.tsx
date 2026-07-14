"use client";
import { useEffect, useRef, useState } from "react";
import { Trophy, MapPin, Rocket, Headphones } from "lucide-react";

const stats = [
  { number: 200, suffix: "+", label: "Clients Served", description: "Businesses trust Jolric across Kenya" },
  { number: 10, suffix: "+", label: "Years Experience", description: "Decade of enterprise technology expertise" },
  { number: 99, suffix: ".9%", label: "Uptime SLA", description: "Guaranteed reliability for your operations" },
  { number: 6, suffix: "", label: "Core Products", description: "ERP, accounting and security solutions" },
  { number: 50, suffix: "+", label: "Expert Team", description: "Certified engineers and consultants" },
  { number: 24, suffix: "/7", label: "Support", description: "Round the clock technical assistance" },
];

const whyItems = [
  { icon: Trophy, title: "Certified Partners", desc: "Official partners of Tally, Fortinet, and leading global technology brands." },
  { icon: MapPin, title: "Kenya-Focused", desc: "Deep understanding of local compliance, tax laws, and business environment." },
  { icon: Rocket, title: "Fast Implementation", desc: "Get up and running in days, not months, with our proven onboarding process." },
  { icon: Headphones, title: "Dedicated Support", desc: "Your own account manager and 24/7 technical support team, always ready." },
];

function CountUp({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          let start = 0;
          const step = Math.ceil(target / 60);
          const timer = setInterval(() => {
            start += step;
            if (start >= target) { setCount(target); clearInterval(timer); }
            else { setCount(start); }
          }, 16);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.8rem, 4vw, 4rem)", fontWeight: 300, color: "#34d385", lineHeight: 1, letterSpacing: "-0.02em" }}>
      {count}{suffix}
    </div>
  );
}

export default function Stats() {
  return (
    <section id="stats" style={{ position: "relative", padding: "9rem 0", overflow: "hidden" }}>

      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/images/1112.png')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,16,12,0.93) 0%, rgba(5,16,12,0.80) 50%, rgba(5,16,12,0.93) 100%)" }} />
      <div className="grid-lines" />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "0 2.5rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "5rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "1.2rem" }}>
            <div style={{ width: "32px", height: "1px", background: "#34d385" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#34d385" }}>Why Choose Us</span>
            <div style={{ width: "32px", height: "1px", background: "#34d385" }} />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.4rem, 4.5vw, 4rem)", fontWeight: 300, color: "#f0f9f4", lineHeight: 1.1, marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>
            Trusted by Businesses{" "}
            <em style={{ fontStyle: "italic", background: "linear-gradient(135deg, #34d385, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Across Kenya
            </em>
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1.05rem", fontWeight: 300, color: "rgba(224,242,233,0.60)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.9 }}>
            A decade of excellence in numbers.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1px", background: "rgba(52,211,133,0.08)", borderRadius: "20px", overflow: "hidden", border: "1px solid rgba(52,211,133,0.10)", marginBottom: "7rem" }}>
          {stats.map((stat, i) => (
            <div key={i}
              style={{ background: "rgba(8,20,15,0.90)", padding: "2.5rem", textAlign: "center", transition: "all 0.4s ease", position: "relative" }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(12,28,20,0.98)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(8,20,15,0.90)"; }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: "linear-gradient(90deg, transparent, rgba(52,211,133,0.40), transparent)" }} />
              <CountUp target={stat.number} suffix={stat.suffix} />
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 500, fontSize: "0.85rem", color: "#f0f9f4", marginTop: "0.8rem", marginBottom: "0.4rem", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                {stat.label}
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 300, fontSize: "0.80rem", color: "rgba(224,242,233,0.45)", lineHeight: 1.6, letterSpacing: "0.01em" }}>
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Why Jolric Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", marginBottom: "1.2rem" }}>
            <div style={{ width: "32px", height: "1px", background: "#c9a84c" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.68rem", letterSpacing: "0.25em", textTransform: "uppercase", color: "#c9a84c" }}>Our Advantage</span>
            <div style={{ width: "32px", height: "1px", background: "#c9a84c" }} />
          </div>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 300, color: "#f0f9f4", letterSpacing: "-0.02em" }}>
            The{" "}
            <em style={{ fontStyle: "italic", background: "linear-gradient(135deg, #34d385, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Jolric
            </em>
            {" "}Difference
          </h2>
        </div>

        {/* Why Grid */}
        <div className="why-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.5rem" }}>
          {whyItems.map((item, i) => {
            const Icon = item.icon;
            return (
              <div key={i}
                style={{ background: "rgba(8,20,15,0.80)", backdropFilter: "blur(16px)", border: "1px solid rgba(52,211,133,0.08)", borderRadius: "16px", padding: "2.5rem 2rem", textAlign: "center", transition: "all 0.4s ease" }}
                onMouseEnter={(e) => { e.currentTarget.style.border = "1px solid rgba(201,168,76,0.30)"; e.currentTarget.style.transform = "translateY(-6px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.border = "1px solid rgba(52,211,133,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <div style={{ width: "52px", height: "52px", border: "1px solid rgba(201,168,76,0.25)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 1.5rem" }}>
                  <Icon size={22} color="#c9a84c" strokeWidth={1.5} />
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.4rem", fontWeight: 400, color: "#f0f9f4", marginBottom: "0.8rem", letterSpacing: "-0.01em" }}>
                  {item.title}
                </h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.85rem", fontWeight: 300, color: "rgba(224,242,233,0.55)", lineHeight: 1.8, letterSpacing: "0.01em" }}>
                  {item.desc}
                </p>
              </div>
            );
          })}
        </div>

      </div>

      <style>{`
        @media (max-width: 1024px) { .stats-grid { grid-template-columns: repeat(2, 1fr) !important; } .why-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px) { .stats-grid { grid-template-columns: 1fr !important; } .why-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}