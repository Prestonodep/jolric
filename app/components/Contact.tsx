"use client";
import { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const msg = `Hello Jolric! My name is ${formData.name}. Company: ${formData.company}. Email: ${formData.email}. Phone: ${formData.phone}. Interested in: ${formData.service}. Message: ${formData.message}`;
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open("https://wa.me/254747139366?text=" + encodeURIComponent(msg), "_blank");
    }, 1200);
  };

  const contactInfo = [
    { icon: "📱", label: "WhatsApp", value: "+254 747 139 366", action: () => window.open("https://wa.me/254747139366", "_blank") },
    { icon: "📧", label: "Email", value: "sales@jolric.co.ke", action: () => window.open("mailto:info@jolric.co.ke", "_blank") },
    { icon: "📍", label: "Location", value: "Nairobi, Kenya", action: () => {} },
    { icon: "🕐", label: "Business Hours", value: "Mon–Fri, 8am–6pm", action: () => {} },
  ];

  return (
    <section id="contact" style={{ position: "relative", padding: "8rem 0", overflow: "hidden" }}>

      <div style={{ position: "absolute", inset: 0, backgroundImage: "url('/images/11225.png')", backgroundSize: "cover", backgroundPosition: "center" }} />
      <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(5,16,12,0.94) 0%, rgba(5,16,12,0.82) 50%, rgba(5,16,12,0.95) 100%)" }} />
      <div className="grid-lines" />

      <div style={{ position: "relative", zIndex: 10, maxWidth: "1280px", margin: "0 auto", padding: "0 2rem" }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4rem" }}>
          <span className="section-label">Get In Touch</span>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(2.2rem, 4vw, 3.5rem)", fontWeight: 500, color: "#f0f9f4", marginTop: "0.8rem", marginBottom: "1rem" }}>
            Let us{" "}
            <span style={{ background: "linear-gradient(135deg, #34d385, #c9a84c)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Talk Business
            </span>
          </h2>
          <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "1rem", fontWeight: 300, color: "rgba(224,242,233,0.65)", maxWidth: "500px", margin: "0 auto", lineHeight: 1.8 }}>
            Ready to transform your business? Fill the form and we will reach out via WhatsApp within minutes.
          </p>
        </div>

        <div className="contact-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1.6fr", gap: "3rem", alignItems: "start" }}>

          {/* Left — Contact Info */}
          <div>
            <div style={{ marginBottom: "2.5rem" }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.8rem", fontWeight: 500, color: "#f0f9f4", marginBottom: "1rem" }}>
                Contact Information
              </h3>
              <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.9rem", fontWeight: 300, color: "rgba(224,242,233,0.60)", lineHeight: 1.8 }}>
                Reach us directly via WhatsApp or email. We respond fast and speak your language — business.
              </p>
            </div>

            {/* Contact Cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2.5rem" }}>
              {contactInfo.map((item, i) => (
                <div
                  key={i}
                  onClick={item.action}
                  style={{ display: "flex", alignItems: "center", gap: "1rem", background: "rgba(10,25,18,0.70)", backdropFilter: "blur(16px)", border: "1px solid rgba(52,211,133,0.12)", borderRadius: "12px", padding: "1.2rem 1.5rem", cursor: item.action.toString() !== "() => {}" ? "pointer" : "default", transition: "all 0.3s ease" }}
                  onMouseEnter={(e) => { if (item.action.toString() !== "() => {}") { e.currentTarget.style.borderColor = "rgba(52,211,133,0.35)"; e.currentTarget.style.transform = "translateX(4px)"; } }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.12)"; e.currentTarget.style.transform = "translateX(0)"; }}
                >
                  <div style={{ width: "44px", height: "44px", background: "rgba(52,211,133,0.12)", border: "1px solid rgba(52,211,133,0.20)", borderRadius: "10px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1.2rem", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.15em", color: "#34d385", textTransform: "uppercase", marginBottom: "3px", opacity: 0.8 }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.92rem", fontWeight: 500, color: "#f0f9f4" }}>
                      {item.value}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp Direct CTA */}
            <div style={{ background: "rgba(37,211,102,0.08)", border: "1px solid rgba(37,211,102,0.20)", borderRadius: "16px", padding: "1.5rem" }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.85rem", fontWeight: 500, color: "#f0f9f4", marginBottom: "0.5rem" }}>
                Prefer to chat directly?
              </div>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.8rem", fontWeight: 300, color: "rgba(224,242,233,0.60)", marginBottom: "1.2rem", lineHeight: 1.6 }}>
                Click below to open WhatsApp and start a conversation with our team right now.
              </div>
              <button
                onClick={() => window.open("https://wa.me/254747139366", "_blank")}
                style={{ display: "flex", alignItems: "center", gap: "10px", background: "#25D366", color: "#fff", border: "none", borderRadius: "8px", padding: "12px 24px", fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: "0.88rem", cursor: "pointer", transition: "all 0.3s ease", width: "100%", justifyContent: "center" }}
                onMouseEnter={(e) => { e.currentTarget.style.background = "#20b558"; e.currentTarget.style.transform = "translateY(-2px)"; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = "#25D366"; e.currentTarget.style.transform = "translateY(0)"; }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.843L.057 23.57a.75.75 0 00.914.914l5.727-1.471A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.696 9.696 0 01-4.945-1.355l-.355-.21-3.666.941.975-3.553-.23-.366A9.699 9.699 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
                </svg>
                Open WhatsApp Now
              </button>
            </div>
          </div>

          {/* Right — Form */}
          <div style={{ background: "rgba(10,25,18,0.78)", backdropFilter: "blur(20px)", border: "1px solid rgba(52,211,133,0.12)", borderRadius: "20px", padding: "2.5rem", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: "linear-gradient(90deg, transparent, #34d385, #c9a84c, transparent)" }} />

            {submitted ? (
              <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "2rem", color: "#34d385", marginBottom: "1rem" }}>
                  Message Sent!
                </h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.92rem", color: "rgba(224,242,233,0.65)", lineHeight: 1.8, marginBottom: "2rem" }}>
                  Your WhatsApp has been opened with your message. Our team will respond shortly!
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.85rem", fontWeight: 600, padding: "12px 28px", background: "#34d385", color: "#05100c", border: "none", borderRadius: "6px", cursor: "pointer" }}
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "1.6rem", fontWeight: 500, color: "#f0f9f4", marginBottom: "0.5rem" }}>
                  Send Us a Message
                </h3>
                <p style={{ fontFamily: "'Outfit', sans-serif", fontSize: "0.85rem", fontWeight: 300, color: "rgba(224,242,233,0.55)", marginBottom: "2rem" }}>
                  Fill in your details and we will get back to you via WhatsApp.
                </p>

                <form onSubmit={handleSubmit}>
                  <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em", color: "#34d385", textTransform: "uppercase", display: "block", marginBottom: "6px", opacity: 0.8 }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Kamau"
                        style={{ width: "100%", background: "rgba(5,16,12,0.60)", border: "1px solid rgba(52,211,133,0.15)", borderRadius: "8px", padding: "12px 16px", fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: "#f0f9f4", outline: "none", transition: "border 0.3s ease" }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.50)"; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.15)"; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em", color: "#34d385", textTransform: "uppercase", display: "block", marginBottom: "6px", opacity: 0.8 }}>
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@company.co.ke"
                        style={{ width: "100%", background: "rgba(5,16,12,0.60)", border: "1px solid rgba(52,211,133,0.15)", borderRadius: "8px", padding: "12px 16px", fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: "#f0f9f4", outline: "none", transition: "border 0.3s ease" }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.50)"; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.15)"; }}
                      />
                    </div>
                  </div>

                  <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1rem" }}>
                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em", color: "#34d385", textTransform: "uppercase", display: "block", marginBottom: "6px", opacity: 0.8 }}>
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 7XX XXX XXX"
                        style={{ width: "100%", background: "rgba(5,16,12,0.60)", border: "1px solid rgba(52,211,133,0.15)", borderRadius: "8px", padding: "12px 16px", fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: "#f0f9f4", outline: "none", transition: "border 0.3s ease" }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.50)"; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.15)"; }}
                      />
                    </div>
                    <div>
                      <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em", color: "#34d385", textTransform: "uppercase", display: "block", marginBottom: "6px", opacity: 0.8 }}>
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Your Company Ltd"
                        style={{ width: "100%", background: "rgba(5,16,12,0.60)", border: "1px solid rgba(52,211,133,0.15)", borderRadius: "8px", padding: "12px 16px", fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: "#f0f9f4", outline: "none", transition: "border 0.3s ease" }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.50)"; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.15)"; }}
                      />
                    </div>
                  </div>

                  <div style={{ marginBottom: "1rem" }}>
                    <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em", color: "#34d385", textTransform: "uppercase", display: "block", marginBottom: "6px", opacity: 0.8 }}>
                      Service Interested In *
                    </label>
                    <select
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      style={{ width: "100%", background: "rgba(5,16,12,0.60)", border: "1px solid rgba(52,211,133,0.15)", borderRadius: "8px", padding: "12px 16px", fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: formData.service ? "#f0f9f4" : "rgba(224,242,233,0.35)", outline: "none", transition: "border 0.3s ease", cursor: "pointer" }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.50)"; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.15)"; }}
                    >
                      <option value="" disabled style={{ background: "#0c1e17" }}>Select a service...</option>
                      <option value="Tally ERP" style={{ background: "#0c1e17" }}>Tally ERP</option>
                      <option value="Accolyst" style={{ background: "#0c1e17" }}>Accolyst</option>
                      <option value="atACC" style={{ background: "#0c1e17" }}>atACC</option>
                      <option value="Enerpize ERP" style={{ background: "#0c1e17" }}>Enerpize ERP</option>
                      <option value="FortiClient EMS" style={{ background: "#0c1e17" }}>FortiClient EMS</option>
                      <option value="Easy Identity" style={{ background: "#0c1e17" }}>Easy Identity</option>
                      <option value="General Inquiry" style={{ background: "#0c1e17" }}>General Inquiry</option>
                    </select>
                  </div>

                  <div style={{ marginBottom: "1.5rem" }}>
                    <label style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.62rem", letterSpacing: "0.12em", color: "#34d385", textTransform: "uppercase", display: "block", marginBottom: "6px", opacity: 0.8 }}>
                      Your Message *
                    </label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      placeholder="Tell us about your business and what you need help with..."
                      style={{ width: "100%", background: "rgba(5,16,12,0.60)", border: "1px solid rgba(52,211,133,0.15)", borderRadius: "8px", padding: "12px 16px", fontFamily: "'Outfit', sans-serif", fontSize: "0.88rem", color: "#f0f9f4", outline: "none", transition: "border 0.3s ease", resize: "vertical", lineHeight: 1.7 }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.50)"; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = "rgba(52,211,133,0.15)"; }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", background: loading ? "rgba(52,211,133,0.50)" : "#34d385", color: "#05100c", border: "none", borderRadius: "8px", padding: "15px 28px", fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: "0.92rem", letterSpacing: "0.05em", cursor: loading ? "not-allowed" : "pointer", transition: "all 0.3s ease" }}
                    onMouseEnter={(e) => { if (!loading) e.currentTarget.style.background = "#fff"; }}
                    onMouseLeave={(e) => { if (!loading) e.currentTarget.style.background = "#34d385"; }}
                  >
                    {loading ? "Sending..." : "Send via WhatsApp"}
                    {!loading && <span>→</span>}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contact-grid { grid-template-columns: 1fr !important; }
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>

    </section>
  );
}