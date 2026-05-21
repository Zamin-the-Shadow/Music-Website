"use client";

import { Headphones } from "lucide-react";

export default function Loading() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "75vh",
      width: "100%",
      gap: "40px",
      textAlign: "center"
    }}>
      {/* Concentric Cosmic Soundwave Ripples */}
      <div style={{
        position: "relative",
        width: "120px",
        height: "120px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }}>
        {/* Ripple 1 */}
        <div style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          border: "1px solid rgba(0, 229, 255, 0.4)",
          animation: "ripple 2s infinite linear"
        }}></div>

        {/* Ripple 2 */}
        <div style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          border: "1px solid rgba(0, 229, 255, 0.2)",
          animation: "ripple 2s infinite linear",
          animationDelay: "0.6s"
        }}></div>

        {/* Ripple 3 */}
        <div style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          borderRadius: "50%",
          border: "1px solid rgba(255, 0, 85, 0.15)",
          animation: "ripple 2s infinite linear",
          animationDelay: "1.2s"
        }}></div>

        {/* Center Glowing Hub */}
        <div style={{
          position: "relative",
          width: "70px",
          height: "70px",
          borderRadius: "50%",
          background: "#060B19",
          border: "2px solid var(--accent-cyan)",
          boxShadow: "0 0 20px rgba(0, 229, 255, 0.4)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 2,
          animation: "pulseGlow 2s infinite ease-in-out"
        }}>
          <Headphones size={30} color="var(--accent-cyan)" style={{ animation: "float 3s ease-in-out infinite" }} />
        </div>
      </div>

      {/* Mini Equalizer Bounce */}
      <div style={{
        display: "flex",
        alignItems: "flex-end",
        justifyContent: "center",
        gap: "4px",
        height: "40px"
      }}>
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            style={{
              width: "4px",
              height: "30px",
              background: "var(--accent-cyan)",
              borderRadius: "2px",
              animation: "loadingWave 1.2s infinite ease-in-out",
              animationDelay: `${i * 0.15}s`,
              transformOrigin: "bottom"
            }}
          ></div>
        ))}
      </div>

      {/* Futuristic Status Reads */}
      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
        <h3 className="text-gradient" style={{
          fontSize: "20px",
          fontWeight: "800",
          letterSpacing: "3px",
          textTransform: "uppercase",
          margin: 0
        }}>
          Tuning Frequency
        </h3>
        <span style={{
          fontSize: "12px",
          fontWeight: "700",
          color: "var(--accent-magenta)",
          letterSpacing: "4px",
          textTransform: "uppercase"
        }}>
          [ Connecting to Aura Stream ]
        </span>
      </div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
      `}</style>
    </div>
  );
}
