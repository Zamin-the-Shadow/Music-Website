"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import styles from "../page.module.css";
import { useAudio } from "../../context/AudioContext";

// Genre definitions with matching song titles
const GENRE_MAP = {
  "Romance": [
    "Bol Do Na Zara", "Hawa Banke", "Buhe Bariyan (Slowed)", "Humnava Mere",
    "Mera Pyar Tera Pyar", "Meri Aashiqui", "Sunn Raha Hai", "Tum Hi Ho",
    "Tu Hi Haqeeqat", "Hamnawa", "Heeriye", "Humrahi OST", "Kangna Tera Ni",
    "Tere Nal Pyar Way", "Pyaar Kyun Banaya", "Wanna Make You My Girlfriend",
    "Majboor", "Main Tera Hoya", "Deewane", "Dhundla", "Dilawara",
    "Dheere Dheere", "Hum Deewane", "Panchi Wang", "Tu Hi Tu",
    "MARHAMI", "MARHAMI 2.0"
  ],
  "Punjabi": [
    "Amplifier", "Brown Munde", "Brown Rang", "Buhe Bariyan (Slowed)",
    "Calaboose", "Devil", "Excuses", "Heeriye", "Kangna Tera Ni",
    "Mukhda Dikha Do", "Panchi Wang", "Rata Kaliyan", "ACE", "OG",
    "Together", "Supreme", "Wavy", "Deewane", "Satisfya",
    "Main Tera Hoya", "Dhun Saiyaara", "Title Track Saiyaara"
  ],
  "Hip-Hop": [
    "Brown Munde", "Brown Rang", "Calaboose", "Devil", "Excuses",
    "Millionaire", "ACE", "OG", "Together", "Supreme", "Wavy",
    "Satisfya", "Amplifier", "Mukhda Dikha Do", "CTY", "TU",
    "Sky's Limit", "Shubh - ACE"
  ],
  "Bollywood": [
    "Bol Do Na Zara", "Mera Pyar Tera Pyar", "Meri Aashiqui",
    "Sunn Raha Hai", "Tum Hi Ho", "Tu Hi Haqeeqat", "Humnava Mere",
    "Dheere Dheere", "Dhun Saiyaara", "Title Track Saiyaara",
    "Millionaire", "Hamnawa", "Beqadra"
  ],
  "Chill": [
    "Buhe Bariyan (Slowed)", "Hawa Banke", "Resonance", "Hamnawa",
    "Dhundla", "Dilawara", "MARHAMI", "MARHAMI 2.0", "Hum Deewane",
    "Tu Hi Tu", "Panchi Wang", "Majboor", "Deewane", "Naif Gims",
    "Rata Kaliyan", "Pyaar Kyun Banaya"
  ],
  "Party": [
    "Brown Munde", "Brown Rang", "Amplifier", "Satisfya", "ACE",
    "OG", "Supreme", "Wavy", "Excuses", "Mukhda Dikha Do",
    "Devil", "Calaboose", "CTY", "TU", "Millionaire",
    "Wanna Make You My Girlfriend"
  ],
  "Pakistani": [
    "Amplifier", "Satisfya", "Beqadra", "Bol Do Na Zara", "Kangna Tera Ni",
    "Main Tera Hoya", "Hamnawa", "Humrahi OST", "Majboor", "Tere Nal Pyar Way",
    "Dhundla", "Dilawara", "Panchi Wang", "Rata Kaliyan", "Pyaar Kyun Banaya",
    "MARHAMI", "MARHAMI 2.0", "Hum Deewane", "CTY", "TU", "Naif Gims",
    "Heeriye", "AUD Voice Note"
  ],
  "Sad": [
    "Tum Hi Ho", "Sunn Raha Hai", "Humnava Mere", "Meri Aashiqui",
    "Tu Hi Haqeeqat", "Buhe Bariyan (Slowed)", "Dhundla", "Hamnawa",
    "MARHAMI", "Majboor", "Deewane", "Panchi Wang", "Rata Kaliyan",
    "Mera Pyar Tera Pyar", "Dheere Dheere", "Main Tera Hoya"
  ]
};

const GENRE_COLORS = {
  "Romance":    { border: "#ff6b9d", bg: "rgba(255, 107, 157, 0.12)", emoji: "💕" },
  "Punjabi":    { border: "#ff9a3c", bg: "rgba(255, 154, 60, 0.12)",  emoji: "🎺" },
  "Hip-Hop":    { border: "#00e5ff", bg: "rgba(0, 229, 255, 0.12)",   emoji: "🎤" },
  "Bollywood":  { border: "#c084fc", bg: "rgba(192, 132, 252, 0.12)", emoji: "🎬" },
  "Chill":      { border: "#67e8f9", bg: "rgba(103, 232, 249, 0.12)", emoji: "🌊" },
  "Party":      { border: "#fbbf24", bg: "rgba(251, 191, 36, 0.12)",  emoji: "🔥" },
  "Pakistani":  { border: "#4ade80", bg: "rgba(74, 222, 128, 0.12)",  emoji: "🎵" },
  "Sad":        { border: "#818cf8", bg: "rgba(129, 140, 248, 0.12)", emoji: "🌙" },
};

export default function ExplorePage() {
  const { playlist, playTrack } = useAudio();
  const [activeGenre, setActiveGenre] = useState(null);

  const genres = Object.keys(GENRE_MAP);

  // Filter songs by active genre, or show all if none selected
  const filteredSongs = activeGenre
    ? playlist.filter(song =>
        GENRE_MAP[activeGenre]?.some(title =>
          song.title.toLowerCase().includes(title.toLowerCase()) ||
          title.toLowerCase().includes(song.title.toLowerCase())
        )
      )
    : playlist;

  const handleGenreClick = (genre) => {
    setActiveGenre(activeGenre === genre ? null : genre);
  };

  return (
    <>
      {/* Genre Filters */}
      <section>
        <div className={styles.sectionTitle}>
          <span>Explore Genres</span>
          {activeGenre && (
            <span
              className={styles.seeAll}
              onClick={() => setActiveGenre(null)}
              style={{ cursor: "pointer" }}
            >
              Clear Filter ✕
            </span>
          )}
        </div>
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap", marginBottom: "28px" }}>
          {genres.map((genre) => {
            const colors = GENRE_COLORS[genre];
            const isActive = activeGenre === genre;
            const count = playlist.filter(song =>
              GENRE_MAP[genre]?.some(title =>
                song.title.toLowerCase().includes(title.toLowerCase()) ||
                title.toLowerCase().includes(song.title.toLowerCase())
              )
            ).length;

            return (
              <button
                key={genre}
                onClick={() => handleGenreClick(genre)}
                className="glass-panel"
                style={{
                  padding: "12px 22px",
                  borderRadius: "20px",
                  cursor: "pointer",
                  fontWeight: "600",
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: isActive ? colors.bg : "var(--bg-glass)",
                  border: `1px solid ${isActive ? colors.border : "var(--border-glass)"}`,
                  color: isActive ? colors.border : "var(--text-primary)",
                  transition: "all 0.25s ease",
                  boxShadow: isActive ? `0 0 16px ${colors.border}40` : "none",
                  transform: isActive ? "translateY(-2px)" : "none"
                }}
              >
                <span>{colors.emoji}</span>
                <span>{genre}</span>
                <span style={{
                  fontSize: "11px",
                  background: isActive ? colors.border : "var(--bg-glass-hover)",
                  color: isActive ? "#000" : "var(--text-secondary)",
                  borderRadius: "10px",
                  padding: "1px 7px",
                  fontWeight: 700
                }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Songs Grid */}
      <section>
        <div className={styles.sectionTitle}>
          <span>
            {activeGenre ? `${GENRE_COLORS[activeGenre].emoji} ${activeGenre} Songs` : "All Songs"}
          </span>
          <span className={styles.seeAll}>{filteredSongs.length} tracks</span>
        </div>

        {filteredSongs.length === 0 ? (
          <div style={{ textAlign: "center", padding: "60px 20px", color: "var(--text-secondary)" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🎵</div>
            <div style={{ fontSize: "16px" }}>No songs found in this genre yet.</div>
          </div>
        ) : (
          <div className={styles.grid}>
            {filteredSongs.map((song, i) => (
              <div
                key={i}
                className={`${styles.card} glass-panel`}
                onClick={() => playTrack(song.title)}
                style={{ cursor: "pointer" }}
              >
                <div className={styles.cardImageWrapper}>
                  <img src={song.cover} alt={song.title} className={styles.cardImage} />
                  <div className={styles.playOverlay}>
                    <div className={styles.playButton}>
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className={styles.cardTitle}>{song.title}</div>
                  <div className={styles.cardSubtitle}>{song.artist}</div>
                  {/* Genre tags on the card */}
                  <div style={{ display: "flex", gap: "4px", flexWrap: "wrap", marginTop: "6px" }}>
                    {Object.entries(GENRE_MAP)
                      .filter(([, titles]) =>
                        titles.some(title =>
                          song.title.toLowerCase().includes(title.toLowerCase()) ||
                          title.toLowerCase().includes(song.title.toLowerCase())
                        )
                      )
                      .slice(0, 2)
                      .map(([g]) => (
                        <span
                          key={g}
                          style={{
                            fontSize: "10px",
                            padding: "2px 8px",
                            borderRadius: "8px",
                            background: GENRE_COLORS[g]?.bg || "var(--bg-glass)",
                            color: GENRE_COLORS[g]?.border || "var(--text-secondary)",
                            border: `1px solid ${GENRE_COLORS[g]?.border || "var(--border-glass)"}`,
                            fontWeight: 600
                          }}
                        >
                          {GENRE_COLORS[g]?.emoji} {g}
                        </span>
                      ))
                    }
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
