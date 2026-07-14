"use client";
import { useEffect, useRef, useState } from "react";

const testimonials = [
  { name: "James Mwangi", role: "Finance Director", company: "Nairobi Distributors Ltd", initial: "JM", color: "#34d385", text: "Jolric implemented Tally ERP for our company and completely transformed how we manage our accounts. The team was professional, fast, and genuinely understood our business needs. Our month-end closing went from 5 days to just 1 day.", product: "Tally ERP", rating: 5 },
  { name: "Sarah Wanjiku", role: "CEO", company: "Wanjiku & Associates", initial: "SW", color: "#c9a84c", text: "We switched to Accolyst on Jolric's recommendation and have never looked back. The cloud access means I can check our financials from anywhere. Their support team is always just a WhatsApp message away — that matters a lot to us.", product: "Accolyst", rating: 5 },
  { name: "David Otieno", role: "IT Manager", company: "Kenya Logistics Group", initial: "DO", color: "#34d385", text: "FortiClient EMS deployment was seamless. Jolric's cybersecurity team handled everything from installation to staff training. Our network is now fully protected and we have complete visibility of every endpoint. Outstanding service.", product: "FortiClient EMS", rating: 5 },
  { name: "Grace Kamau", role: "Operations Manager", company: "KGS Holdings", initial: "GK", color: "#c9a84c", text: "Energize ERP brought all our departments together on one platform. Before Jolric, our HR, finance and supply chain teams were all working in silos. Now everything is connected and the efficiency gains have been remarkable.", product: "Energize ERP", rating: 5 },
  { name: "Peter Njoroge", role: "Managing Director", company: "Njoroge Tech Solutions", initial: "PN", color: "#34d385", text: "Easy Identity solved our access management nightmare. We had over 80 staff accessing different systems with no way to control it properly. Jolric deployed Easy Identity and we now have full SSO and role-based access. Game changer.", product: "Easy Identity", rating: 5 },
  { name: "Lucy Achieng", role: "Chief Accountant", company: "Achieng Manufacturing", initial: "LA", color: "#c9a84c", text: "atACC handles our complex multi-branch accounting perfectly. We have 4 branches in different counties and atACC consolidates everything beautifully. Jolric's implementation team was knowledgeable and very patient with our team.", product: "atACC", rating: 5 },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const sectionRef = useRef<HTMLDivElement>(null);

  const goTo = (index: number) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => { setActive(index); setIsAnimating(false); }, 300);
  };

  const next = () => goTo((active + 1) % testimonials.length);
  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length);

  useEffect(() => {
    intervalRef.current = setInterval(() => { next(); }, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [active]);

  useEffect(() => {
    if (sectionRef.current) sectionRef.current.classList.add("visible");
  }, []);

  const t = testimonials[active];

  return (
    <section id="testimonials" style={{ position: "relative", padding: "8rem 0", overflow: "hidden" }}>

      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/images/11223.png')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,16,12,0.93) 0%, rgba(5,16,12,0.80) 50%, rgba(5,16,12,0.93) 100%)" }} />
      <div className="grid-lines" />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>

        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span className="section-label">Client Stories</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 500, color: "#f0f9f4", marginTop: "0.8rem", marginBottom: "1rem" }}>
            What Our{" "}
            <span style={{ background: "linear-gradient(135deg, #34d385, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Clients Say
            </span>
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1rem", fontWeight: 300, color: "rgba(224,242,233,0.65)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.8 }}>
            Real results from real businesses across Kenya who trust Jolric to power their operations.
          </p>
        </div>

        <div ref={sectionRef} className="fade-up" style={{ maxWidth: "860px", margin: "0 auto", marginBottom: "3rem" }}>
          <div style={{ background: "rgba(10,25,18,0.80)", backdropFilter: "blur(20px)", border: "1px solid " + t.color + "30", borderRadius: "20px", padding: "3rem", transition: "opacity 0.3s ease, transform 0.3s ease", opacity: isAnimating ? 0 : 1, transform: isAnimating ? "translateY(10px)" : "translateY(0)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, " + t.color + ", transparent)" }} />
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "5rem", color: t.color, opacity: 0.15, lineHeight: 1, marginBottom: "-1rem" }}>"</div>
            <div style={{ display: "flex", gap: "4px", marginBottom: "1.5rem" }}>
              {[...Array(t.rating)].map((_, i) => (
                <span key={i} style={{ color: "#c9a84c", fontSize: "1rem" }}>★</span>
              ))}
            </div>
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(1.1rem, 2vw, 1.4rem)", fontWeight: 400, fontStyle: "italic", color: "rgba(240,249,244,0.90)", lineHeight: 1.8, marginBottom: "2rem" }}>
              {t.text}
            </p>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: t.color + "25", border: "2px solid " + t.color + "50", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "0.9rem", color: t.color }}>
                  {t.initial}
                </div>
                <div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "0.95rem", color: "#f0f9f4" }}>{t.name}</div>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 300, fontSize: "0.8rem", color: "rgba(224,242,233,0.55)" }}>{t.role} — {t.company}</div>
                </div>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", letterSpacing: "0.12em", padding: "5px 14px", background: t.color + "15", border: "1px solid " + t.color + "30", borderRadius: "100px", color: t.color }}>
                {t.product}
              </span>
            </div>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1.5rem", marginBottom: "3rem" }}>
          <button onClick={prev}
            style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(10,25,18,0.70)", border: "1px solid rgba(52,211,133,0.20)", color: "#34d385", fontSize: "1.1rem", cursor: "pointer", transition: "all 0.3s ease", display: "flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(52,211,133,0.15)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(10,25,18,0.70)"; }}>
            ←
          </button>
          <div style={{ display: "flex", gap: "8px" }}>
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => goTo(i)}
                style={{ width: active === i ? "28px" : "8px", height: "8px", borderRadius: "100px", background: active === i ? "#34d385" : "rgba(52,211,133,0.25)", border: "none", cursor: "pointer", transition: "all 0.4s ease", padding: 0 }} />
            ))}
          </div>
          <button onClick={next}
            style={{ width: "44px", height: "44px", borderRadius: "50%", background: "rgba(10,25,18,0.70)", border: "1px solid rgba(52,211,133,0.20)", color: "#34d385", fontSize: "1.1rem", cursor: "pointer", transition: "all 0.3s ease", display: "flex", alignItems: "center", justifyContent: "center" }}
            onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(52,211,133,0.15)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(10,25,18,0.70)"; }}>
            →
          </button>
        </div>

        <div className="mini-cards" style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "0.75rem" }}>
          {testimonials.map((item, i) => (
            <button key={i} onClick={() => goTo(i)}
              style={{ background: active === i ? item.color + "18" : "rgba(10,25,18,0.55)", backdropFilter: "blur(10px)", border: active === i ? "1px solid " + item.color + "40" : "1px solid rgba(52,211,133,0.08)", borderRadius: "12px", padding: "1rem", cursor: "pointer", transition: "all 0.3s ease", textAlign: "center" }}>
              <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: item.color + "20", border: "1px solid " + item.color + "40", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "0.75rem", color: item.color, margin: "0 auto 0.5rem" }}>
                {item.initial}
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.7rem", fontWeight: 500, color: active === i ? "#f0f9f4" : "rgba(224,242,233,0.45)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {item.name}
              </div>
            </button>
          ))}
        </div>

      </div>

      <style>{`
        @media (max-width: 768px) { .mini-cards { grid-template-columns: repeat(3, 1fr) !important; } }
        @media (max-width: 480px) { .mini-cards { grid-template-columns: repeat(2, 1fr) !important; } }
      `}</style>
    </section>
  );
}