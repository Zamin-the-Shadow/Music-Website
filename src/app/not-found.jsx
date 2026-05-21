"use client";

import Link from "next/link";
import { Disc, Music, RotateCcw } from "lucide-react";

export default function NotFound() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "75vh",
      textAlign: "center",
      padding: "20px",
      gap: "24px"
    }}>
      <div className="glass-panel" style={{
        padding: "45px 40px",
        borderRadius: "24px",
        border: "1px solid rgba(0, 229, 255, 0.2)",
        background: "rgba(18, 25, 43, 0.4)",
        boxShadow: "0 20px 50px rgba(0, 229, 255, 0.05)",
        maxWidth: "500px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "24px"
      }}>
        {/* Spinning Vinyl Record Visualizer */}
        <div style={{
          position: "relative",
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          background: "rgba(0, 229, 255, 0.05)",
          border: "2px dashed var(--accent-cyan)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          animation: "pulseGlow 2.5s infinite ease-in-out"
        }}>
          {/* Inner Spinning Disc */}
          <div style={{
            animation: "spin 4s linear infinite",
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <Disc size={56} color="var(--accent-cyan)" />
          </div>
          {/* Small Cross/X Overlay for Broken Vinyl Vibe */}
          <div style={{
            position: "absolute",
            fontSize: "12px",
            fontWeight: "900",
            color: "var(--accent-magenta)",
            background: "var(--bg-primary)",
            padding: "2px 6px",
            borderRadius: "4px",
            border: "1px solid var(--accent-magenta)",
            bottom: "5px",
            right: "5px",
            letterSpacing: "1px",
            boxShadow: "0 0 10px rgba(255, 0, 85, 0.4)"
          }}>
            SCRATCHED
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          <h1 className="text-gradient" style={{
            fontSize: "72px",
            fontWeight: "900",
            margin: 0,
            letterSpacing: "3px",
            lineHeight: 1
          }}>404</h1>

          <h2 style={{
            fontSize: "20px",
            fontWeight: "700",
            margin: 0,
            textTransform: "uppercase",
            letterSpacing: "2px",
            color: "var(--accent-cyan)"
          }}>Track Not Found</h2>
          
          <span style={{
            fontSize: "12px",
            fontWeight: "600",
            textTransform: "uppercase",
            color: "var(--accent-magenta)",
            letterSpacing: "3px"
          }}>
            [ STATIC ON THE FREQUENCY ]
          </span>
        </div>

        <p style={{
          color: "var(--text-secondary)",
          fontSize: "14px",
          lineHeight: "1.6",
          margin: 0
        }}>
          The record you are trying to play seems to be scratched, or the signal has drifted into static. Let's get you back to the rhythm.
        </p>

        <div style={{ display: "flex", gap: "12px", width: "100%", marginTop: "5px" }}>
          <button 
            onClick={() => window.history.back()} 
            className="btn glass-panel" 
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "12px",
              border: "1px solid var(--border-glass)",
              background: "var(--bg-glass-hover)",
              fontSize: "14px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
          >
            <RotateCcw size={16} /> Rewind
          </button>
          
          <Link 
            href="/" 
            className="btn btn-primary" 
            style={{
              flex: 1,
              padding: "12px",
              borderRadius: "12px",
              fontSize: "14px",
              fontWeight: "600",
              textDecoration: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
          >
            <Music size={16} /> Back to Beat
          </Link>
        </div>
      </div>

      <style jsx global>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
