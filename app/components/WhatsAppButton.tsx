"use client";
import { useState, useEffect } from "react";

export default function WhatsAppButton() {
  const [visible, setVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "32px",
        right: "32px",
        zIndex: 1000,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "10px",
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "all 0.5s ease",
      }}
    >
      {/* Tooltip */}
      {showTooltip && (
        <div style={{
          background: "rgba(10,25,18,0.95)",
          border: "1px solid rgba(37,211,102,0.25)",
          borderRadius: "10px",
          padding: "10px 16px",
          fontFamily: "'Outfit', sans-serif",
          fontSize: "0.82rem",
          fontWeight: 400,
          color: "#f0f9f4",
          whiteSpace: "nowrap",
          backdropFilter: "blur(10px)",
          boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
        }}>
          💬 Chat with us on WhatsApp
        </div>
      )}

      {/* Button */}
      <div style={{ position: "relative" }}>
        {/* Pulse rings */}
        <div style={{
          position: "absolute", inset: 0,
          borderRadius: "50%",
          background: "rgba(37,211,102,0.25)",
          animation: "wa-pulse 2s ease-out infinite",
        }} />
        <div style={{
          position: "absolute", inset: 0,
          borderRadius: "50%",
          background: "rgba(37,211,102,0.15)",
          animation: "wa-pulse 2s ease-out infinite 0.5s",
        }} />

        <button
          onClick={() => window.open("https://wa.me/254747139366", "_blank")}
          onMouseEnter={() => setShowTooltip(true)}
          onMouseLeave={() => setShowTooltip(false)}
          style={{
            position: "relative",
            width: "58px",
            height: "58px",
            background: "#25D366",
            border: "none",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 20px rgba(37,211,102,0.45)",
            transition: "all 0.3s ease",
            zIndex: 1,
          }}
          onMouseDown={(e) => { e.currentTarget.style.transform = "scale(0.92)"; }}
          onMouseUp={(e) => { e.currentTarget.style.transform = "scale(1.08)"; }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
            <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.554 4.117 1.528 5.843L.057 23.57a.75.75 0 00.914.914l5.727-1.471A11.945 11.945 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.75a9.696 9.696 0 01-4.945-1.355l-.355-.21-3.666.941.975-3.553-.23-.366A9.699 9.699 0 012.25 12C2.25 6.615 6.615 2.25 12 2.25S21.75 6.615 21.75 12 17.385 21.75 12 21.75z"/>
          </svg>
        </button>
      </div>

      <style>{`
        @keyframes wa-pulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.9); opacity: 0; }
        }
      `}</style>
    </div>
  );
}