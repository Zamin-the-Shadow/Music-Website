"use client";

import { useState, useEffect } from "react";
import { User, Volume2, Eye, Shield, Bell } from "lucide-react";
import styles from "../page.module.css";
import { useAudio } from "../../context/AudioContext";

export default function SettingsPage() {
  const { 
    equalizerBypass, 
    setEqualizerBypass, 
    showVisualizer, 
    setShowVisualizer,
    neonGlow,
    setNeonGlow,
    backgroundAnim,
    setBackgroundAnim
  } = useAudio();
  const [activeSection, setActiveSection] = useState("audio");
  const [saved, setSaved] = useState(false);

  // Draft state — pending changes that are only committed on "Save Changes"
  const [settings, setSettings] = useState({
    audioQuality: "lossless",
    equalizer: equalizerBypass,
    visualizer: showVisualizer,
    neonGlow: neonGlow,
    backgroundAnim: backgroundAnim,
    pushNotifications: false,
    emailAlerts: true,
  });

  // Keep draft in sync with context when context loads from localStorage
  useEffect(() => {
    setSettings((prev) => ({
      ...prev,
      equalizer: equalizerBypass,
      visualizer: showVisualizer,
      neonGlow: neonGlow,
      backgroundAnim: backgroundAnim,
    }));
  }, [equalizerBypass, showVisualizer, neonGlow, backgroundAnim]);

  const handleToggle = (key) => {
    setSettings((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSave = () => {
    // Commit drafts to global context
    setEqualizerBypass(settings.equalizer);
    setShowVisualizer(settings.visualizer);
    setNeonGlow(settings.neonGlow);
    setBackgroundAnim(settings.backgroundAnim);
    // Persist to localStorage so they survive page refreshes
    localStorage.setItem("equalizerBypass", JSON.stringify(settings.equalizer));
    localStorage.setItem("showVisualizer", JSON.stringify(settings.visualizer));
    localStorage.setItem("neonGlow", JSON.stringify(settings.neonGlow));
    localStorage.setItem("backgroundAnim", JSON.stringify(settings.backgroundAnim));
    // Brief "Saved!" feedback on the button
    setSaved(true);
    setTimeout(() => setSaved(false), 1800);
  };

  const handleCancel = () => {
    // Revert draft back to currently-committed context values
    setSettings((prev) => ({
      ...prev,
      equalizer: equalizerBypass,
      visualizer: showVisualizer,
      neonGlow: neonGlow,
      backgroundAnim: backgroundAnim,
    }));
  };

  const sections = [
    { id: "audio", label: "Audio & Quality", icon: <Volume2 size={18} /> },
    { id: "visuals", label: "Visual Experience", icon: <Eye size={18} /> },
    { id: "account", label: "Account Profile", icon: <User size={18} /> },
    { id: "security", label: "Security & Alerts", icon: <Shield size={18} /> },
  ];

  return (
    <>
      <div className={styles.sectionTitle} style={{ fontSize: "28px", marginBottom: "20px" }}>Settings</div>

      <div className={styles.settingsContainer}>
        {/* Left Side Section Tabs */}
        <div className={styles.settingsSidebar}>
          {sections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className="btn glass-panel"
              style={{
                justifyContent: "flex-start",
                padding: "14px 20px",
                borderRadius: "12px",
                width: "100%",
                gap: "12px",
                fontWeight: "600",
                fontSize: "14px",
                background: activeSection === sec.id ? "rgba(0, 229, 255, 0.08)" : "var(--bg-glass)",
                border: `1px solid ${activeSection === sec.id ? "var(--accent-cyan)" : "var(--border-glass)"}`,
                color: activeSection === sec.id ? "var(--accent-cyan)" : "var(--text-secondary)",
                transition: "all 0.3s"
              }}
            >
              {sec.icon}
              {sec.label}
            </button>
          ))}
        </div>

        {/* Right Side Settings Panel */}
        <div className="glass-panel" style={{ flex: 1, padding: "30px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "24px", background: "rgba(18, 25, 43, 0.4)" }}>
          {activeSection === "audio" && (
            <>
              <div>
                <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--accent-cyan)" }}>Audio Quality Settings</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Configure stream codecs and audio playback engines.</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Select Audio Quality */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "16px", marginBottom: "4px" }}>Streaming Audio Quality</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Higher quality requires faster connection speeds.</p>
                  </div>
                  <select 
                    value={settings.audioQuality}
                    onChange={(e) => setSettings({ ...settings, audioQuality: e.target.value })}
                    style={{
                      background: "var(--bg-glass)",
                      border: "1px solid var(--border-glass)",
                      color: "var(--text-primary)",
                      padding: "10px 16px",
                      borderRadius: "10px",
                      outline: "none",
                      cursor: "pointer"
                    }}
                  >
                    <option value="normal">Normal (96 kbps)</option>
                    <option value="high">High (160 kbps)</option>
                    <option value="very-high">Very High (320 kbps)</option>
                    <option value="lossless">Lossless (Hi-Fi Flac)</option>
                  </select>
                </div>

                <hr style={{ border: "none", borderBottom: "1px solid var(--border-glass)" }} />

                {/* Equalizer Toggle */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "16px", marginBottom: "4px" }}>Hardware Equalizer Bypass</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Direct stream rendering bypasses local hardware processing.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle("equalizer")} 
                    style={{
                      width: "50px",
                      height: "26px",
                      borderRadius: "13px",
                      background: settings.equalizer ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)",
                      position: "relative",
                      transition: "background 0.3s",
                      padding: 0,
                      border: "none",
                      cursor: "pointer",
                      flexShrink: 0
                    }}
                  >
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: settings.equalizer ? "#060B19" : "white",
                      position: "absolute",
                      top: "3px",
                      left: settings.equalizer ? "27px" : "3px",
                      transition: "left 0.3s, background 0.3s"
                    }}></div>
                  </button>
                </div>

                <hr style={{ border: "none", borderBottom: "1px solid var(--border-glass)" }} />

                {/* Show Visualizer Waveform */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "16px", marginBottom: "4px" }}>Show Visualizer Waveform</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Renders dynamic glowing audio visualizers inside the player.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle("visualizer")} 
                    style={{
                      width: "50px",
                      height: "26px",
                      borderRadius: "13px",
                      background: settings.visualizer ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)",
                      position: "relative",
                      transition: "background 0.3s",
                      padding: 0,
                      border: "none",
                      cursor: "pointer",
                      flexShrink: 0
                    }}
                  >
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: settings.visualizer ? "#060B19" : "white",
                      position: "absolute",
                      top: "3px",
                      left: settings.visualizer ? "27px" : "3px",
                      transition: "left 0.3s, background 0.3s"
                    }}></div>
                  </button>
                </div>
              </div>
            </>
          )}

          {activeSection === "visuals" && (
            <>
              <div>
                <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--accent-cyan)" }}>Visual Experience Settings</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Customize visual accents, animation triggers, and themes.</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Neon Glow Toggle */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "16px", marginBottom: "4px" }}>Neon Glow Effects</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Enable glowing neon accents on buttons, active items, and panels.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle("neonGlow")} 
                    style={{
                      width: "50px",
                      height: "26px",
                      borderRadius: "13px",
                      background: settings.neonGlow ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)",
                      position: "relative",
                      transition: "background 0.3s",
                      padding: 0,
                      border: "none",
                      cursor: "pointer",
                      flexShrink: 0
                    }}
                  >
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: settings.neonGlow ? "#060B19" : "white",
                      position: "absolute",
                      top: "3px",
                      left: settings.neonGlow ? "27px" : "3px",
                      transition: "left 0.3s, background 0.3s"
                    }}></div>
                  </button>
                </div>

                <hr style={{ border: "none", borderBottom: "1px solid var(--border-glass)" }} />

                {/* Animated Backgrounds Toggle */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "16px", marginBottom: "4px" }}>Dynamic Ambient Backgrounds</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Slight color flows and moving radial lights in the background environment.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle("backgroundAnim")} 
                    style={{
                      width: "50px",
                      height: "26px",
                      borderRadius: "13px",
                      background: settings.backgroundAnim ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)",
                      position: "relative",
                      transition: "background 0.3s",
                      padding: 0,
                      border: "none",
                      cursor: "pointer",
                      flexShrink: 0
                    }}
                  >
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: settings.backgroundAnim ? "#060B19" : "white",
                      position: "absolute",
                      top: "3px",
                      left: settings.backgroundAnim ? "27px" : "3px",
                      transition: "left 0.3s, background 0.3s"
                    }}></div>
                  </button>
                </div>
              </div>
            </>
          )}

          {activeSection === "account" && (
            <>
              <div>
                <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--accent-cyan)" }}>Account Profile</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Manage your public profile information and sync options.</p>
              </div>

              <div style={{ display: "flex", gap: "24px", alignItems: "center", background: "var(--bg-glass)", padding: "20px", borderRadius: "16px", border: "1px solid var(--border-glass)" }}>
                <img src="/avatar.png" alt="Profile" style={{ width: "70px", height: "70px", borderRadius: "50%", border: "2px solid var(--accent-cyan)", objectFit: "cover" }} />
                <div>
                  <h4 style={{ fontSize: "18px", marginBottom: "4px" }}>Aura User</h4>
                  <p style={{ color: "var(--text-secondary)", fontSize: "13px", marginBottom: "8px" }}>aura.user@terminal.net</p>
                  <span style={{
                    fontSize: "11px",
                    fontWeight: "700",
                    color: "#060B19",
                    background: "var(--accent-cyan)",
                    padding: "3px 8px",
                    borderRadius: "6px",
                    textTransform: "uppercase",
                    boxShadow: neonGlow ? "0 0 10px rgba(0, 229, 255, 0.4)" : "none"
                  }}>PREMIUM</span>
                </div>
                <button className="btn glass-panel" style={{ marginLeft: "auto", padding: "10px 16px", borderRadius: "10px" }}>Change Account</button>
              </div>
            </>
          )}

          {activeSection === "security" && (
            <>
              <div>
                <h3 style={{ fontSize: "20px", marginBottom: "8px", color: "var(--accent-cyan)" }}>Security & Push Alerts</h3>
                <p style={{ color: "var(--text-secondary)", fontSize: "14px" }}>Secure your credentials and adjust notification preferences.</p>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
                {/* Push Notifications Toggle */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "16px", marginBottom: "4px" }}>Push Notifications</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Get real-time updates for newly dropped tracks and live streams.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle("pushNotifications")} 
                    style={{
                      width: "50px",
                      height: "26px",
                      borderRadius: "13px",
                      background: settings.pushNotifications ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)",
                      position: "relative",
                      transition: "background 0.3s",
                      padding: 0,
                      border: "none",
                      cursor: "pointer",
                      flexShrink: 0
                    }}
                  >
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: settings.pushNotifications ? "#060B19" : "white",
                      position: "absolute",
                      top: "3px",
                      left: settings.pushNotifications ? "27px" : "3px",
                      transition: "left 0.3s, background 0.3s"
                    }}></div>
                  </button>
                </div>

                <hr style={{ border: "none", borderBottom: "1px solid var(--border-glass)" }} />

                {/* Email Alerts Toggle */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <h4 style={{ fontSize: "16px", marginBottom: "4px" }}>Monthly Music Recap Emails</h4>
                    <p style={{ color: "var(--text-secondary)", fontSize: "13px" }}>Receive customized stats, audio maps, and curated mixtapes.</p>
                  </div>
                  <button 
                    onClick={() => handleToggle("emailAlerts")} 
                    style={{
                      width: "50px",
                      height: "26px",
                      borderRadius: "13px",
                      background: settings.emailAlerts ? "var(--accent-cyan)" : "rgba(255,255,255,0.1)",
                      position: "relative",
                      transition: "background 0.3s",
                      padding: 0,
                      border: "none",
                      cursor: "pointer",
                      flexShrink: 0
                    }}
                  >
                    <div style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      background: settings.emailAlerts ? "#060B19" : "white",
                      position: "absolute",
                      top: "3px",
                      left: settings.emailAlerts ? "27px" : "3px",
                      transition: "left 0.3s, background 0.3s"
                    }}></div>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* Action Save Bar */}
          <div style={{ marginTop: "auto", display: "flex", justifyContent: "flex-end", gap: "12px", borderTop: "1px solid var(--border-glass)", paddingTop: "20px" }}>
            <button
              className="btn glass-panel"
              style={{ padding: "12px 24px", borderRadius: "12px" }}
              onClick={handleCancel}
            >
              Cancel
            </button>
            <button
              className="btn btn-primary"
              style={{
                padding: "12px 24px",
                borderRadius: "12px",
                background: saved ? "rgba(0, 200, 120, 0.85)" : undefined,
                transition: "background 0.3s"
              }}
              onClick={handleSave}
            >
              {saved ? "✓ Saved!" : "Save Changes"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
