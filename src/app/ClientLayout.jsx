"use client";

import { useState } from "react";
import { Home, Compass, Library, Settings, Search, Bell, Mic2, Play } from "lucide-react";
import styles from "./page.module.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAudio } from "../context/AudioContext";
import Player from "../components/Player";

export default function ClientLayout({ children }) {
  const pathname = usePathname();
  const { playTrack, playlist, isZenMode, setIsZenMode } = useAudio();
  const [searchQuery, setSearchQuery] = useState("");

  const filteredSongs = searchQuery
    ? playlist.filter(
        (song) => song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  song.artist.toLowerCase().includes(searchQuery.toLowerCase()) ||
                  song.album.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <div className={styles.container}>
      {/* Sidebar */}
      <aside className={`${styles.sidebar} glass-panel`}>
        <div className={styles.logo}>
          <div className="btn-icon">
            <Mic2 size={20} color="#00f0ff" />
          </div>
          <span className="text-gradient">AURA</span>
        </div>

        <nav className={styles.nav}>
          <Link href="/" className={`${styles.navItem} ${pathname === '/' ? styles.active : ''}`}>
            <Home size={20} /> Home
          </Link>
          <Link href="/explore" className={`${styles.navItem} ${pathname === '/explore' ? styles.active : ''}`}>
            <Compass size={20} /> Explore
          </Link>
          <Link href="/library" className={`${styles.navItem} ${pathname === '/library' ? styles.active : ''}`}>
            <Library size={20} /> Library
          </Link>
          <Link href="/settings" className={`${styles.navItem} ${pathname === '/settings' ? styles.active : ''}`}>
            <Settings size={20} /> Settings
          </Link>
        </nav>

        <div className={styles.playlists}>
          <div className={styles.playlistsTitle}>Your Playlists</div>
          <div className={styles.playlistItem} onClick={() => playTrack("Brown Munde", playlist.filter(t => /shubh|imran khan|ap dhillon|honey singh|sidhu moose wala|karan aujla|sandhu/i.test(t.artist + " " + t.title)))} style={{ cursor: "pointer" }}># Punjabi Hip-Hop Mix</div>
          <div className={styles.playlistItem} onClick={() => playTrack("MARHAMI 2.0", playlist.filter(t => /vibe chapters/i.test(t.artist)))} style={{ cursor: "pointer" }}># Vibe Chapters Session</div>
          <div className={styles.playlistItem} onClick={() => playTrack("FEIN", playlist.filter(t => /travis scott|cena|roman reigns|glory/i.test(t.artist + " " + t.title)))} style={{ cursor: "pointer" }}># Global High Energy</div>
          <div className={styles.playlistItem} onClick={() => playTrack("Bol Do Na Zara", playlist.filter(t => /arijit|armaan|jubin|darshan/i.test(t.artist + " " + t.title)))} style={{ cursor: "pointer" }}># Urdu/Hindi Romance</div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className={styles.mainContent}>
        <header className={styles.header}>
          <div className={styles.searchBar} style={{ position: "relative" }}>
            <Search size={18} color="var(--text-secondary)" />
            <input 
              type="text" 
              placeholder="Search for artists, songs, or podcasts..." 
              className={styles.searchInput}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            {/* Floating Dropdown Results */}
            {searchQuery && (
              <div 
                className="glass-panel" 
                style={{ 
                  position: "absolute", 
                  top: "120%", 
                  left: 0, 
                  right: 0, 
                  background: "rgba(10, 15, 30, 0.95)", 
                  backdropFilter: "blur(20px)",
                  border: "1px solid var(--border-glass)",
                  borderRadius: "16px",
                  boxShadow: "0 20px 50px rgba(0,0,0,0.6)",
                  zIndex: 9999,
                  maxHeight: "340px",
                  overflowY: "auto",
                  padding: "10px"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "4px 8px 8px", borderBottom: "1px solid var(--border-glass)", marginBottom: "8px" }}>
                  <span style={{ fontSize: "11px", color: "var(--accent-cyan)", fontWeight: 700, letterSpacing: "1px" }}>SEARCH RESULTS</span>
                  <button 
                    onClick={() => setSearchQuery("")} 
                    style={{ background: "none", border: "none", color: "var(--text-secondary)", cursor: "pointer", fontSize: "11px", fontWeight: 600, padding: 0 }}
                  >
                    Clear
                  </button>
                </div>
                {filteredSongs.length > 0 ? (
                  filteredSongs.map((song, i) => (
                    <div 
                      key={i} 
                      onClick={() => {
                        playTrack(song.title);
                        setSearchQuery("");
                      }}
                      className={styles.searchResultItem}
                      style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "12px", 
                        padding: "8px", 
                        borderRadius: "12px", 
                        cursor: "pointer",
                        transition: "all 0.2s",
                        marginBottom: "4px"
                      }}
                    >
                      <img src={song.cover} alt={song.title} style={{ width: "40px", height: "40px", borderRadius: "8px", objectFit: "cover" }} />
                      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
                        <span style={{ fontSize: "14px", fontWeight: 600, color: "white", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{song.title}</span>
                        <span style={{ fontSize: "12px", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{song.artist} • {song.album}</span>
                      </div>
                      <div 
                        style={{ 
                          width: "28px", 
                          height: "28px", 
                          borderRadius: "50%", 
                          background: "rgba(0, 229, 255, 0.1)", 
                          color: "var(--accent-cyan)", 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center" 
                        }}
                      >
                        <Play size={12} fill="currentColor" />
                      </div>
                    </div>
                  ))
                ) : (
                  <div style={{ padding: "24px 16px", textAlign: "center", color: "var(--text-secondary)", fontSize: "13px" }}>
                    No tracks found matching "{searchQuery}"
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Compact Space-Saving Zen Mode iOS-Style Toggle Switch */}
          <div 
            style={{ 
              display: "flex", 
              alignItems: "center", 
              gap: "6px", 
              marginLeft: "20px",
              marginRight: "20px",
              userSelect: "none"
            }}
          >
            <span 
              style={{ 
                fontSize: "12px", 
                fontWeight: 700, 
                color: isZenMode ? "var(--accent-cyan)" : "var(--text-secondary)", 
                letterSpacing: "1px", 
                textTransform: "uppercase",
                transition: "color 0.3s ease"
              }}
            >
              Zen Mode
            </span>
            <div 
              onClick={() => setIsZenMode(!isZenMode)}
              style={{
                width: "38px",
                height: "20px",
                borderRadius: "10px",
                background: isZenMode ? "var(--accent-cyan)" : "rgba(255, 255, 255, 0.08)",
                border: isZenMode ? "1px solid var(--accent-cyan)" : "1px solid rgba(255, 255, 255, 0.15)",
                position: "relative",
                cursor: "pointer",
                transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                boxShadow: isZenMode ? "0 0 10px rgba(0, 240, 255, 0.45)" : "none"
              }}
            >
              <div 
                style={{
                  width: "14px",
                  height: "14px",
                  borderRadius: "50%",
                  background: isZenMode ? "#040210" : "var(--text-secondary)",
                  position: "absolute",
                  top: "2px",
                  left: isZenMode ? "20px" : "2px",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  boxShadow: "0 1px 3px rgba(0,0,0,0.4)"
                }}
              />
            </div>
          </div>

          <div className={styles.userProfile}>
            <button className="btn btn-icon">
              <Bell size={18} />
            </button>
            <img src="/avatar.png" alt="User Avatar" className={styles.avatar} />
          </div>
        </header>

        {children}
      </main>

      {/* Persistent Background Music Player */}
      <Player />
    </div>
  );
}
