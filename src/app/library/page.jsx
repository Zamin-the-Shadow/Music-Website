"use client";

import { useState } from "react";
import { Play, Heart, Music, Disc, Users, Plus } from "lucide-react";
import styles from "../page.module.css";
import { useAudio } from "../../context/AudioContext";

export default function LibraryPage() {
  const { playlist, playTrack } = useAudio();
  const [activeTab, setActiveTab] = useState("playlists");

  const tabs = [
    { id: "playlists", label: "Playlists", icon: <Music size={16} /> },
    { id: "albums", label: "Albums", icon: <Disc size={16} /> },
    { id: "artists", label: "Artists", icon: <Users size={16} /> },
  ];

  // Helper to dynamically build smart playlists from real files
  const dynamicPlaylists = [
    {
      title: "All Tracks",
      tracks: playlist.length,
      cover: "/cover1.png",
      filter: () => true
    },
    {
      title: "Punjabi Hits",
      tracks: playlist.filter(t => 
        /shubh|imran khan|ap dhillon|honey singh|sidhu moose wala|karan aujla|abeer arora|sandhu|punjabi/i.test(t.artist + " " + t.title)
      ).length,
      cover: "/cover2.png",
      filter: (t) => /shubh|imran khan|ap dhillon|honey singh|sidhu moose wala|karan aujla|abeer arora|sandhu|punjabi/i.test(t.artist + " " + t.title)
    },
    {
      title: "Deep Focus & Chill",
      tracks: playlist.filter(t => 
        /slowed|reverb|dhundla|resonance|zen|sky|voice|note/i.test(t.title + " " + t.album)
      ).length,
      cover: "/cover1.png",
      filter: (t) => /slowed|reverb|dhundla|resonance|zen|sky|voice|note/i.test(t.title + " " + t.album)
    },
    {
      title: "Romantic & OSTs",
      tracks: playlist.filter(t => 
        /arijit|armaan|jubin|darshan|geo|taimoor|jalebi|ost|love|pyar|dil/i.test(t.artist + " " + t.title + " " + t.album)
      ).length,
      cover: "/cover2.png",
      filter: (t) => /arijit|armaan|jubin|darshan|geo|taimoor|jalebi|ost|love|pyar|dil/i.test(t.artist + " " + t.title + " " + t.album)
    }
  ].filter(p => p.tracks > 0);

  // Dynamic Albums Extraction
  const albums = Array.from(
    new Map(
      playlist.map((track) => [
        track.album,
        { title: track.album, artist: track.artist, cover: track.cover }
      ])
    ).values()
  );

  // Dynamic Artists Extraction
  const artists = Array.from(
    new Map(
      playlist.map((track) => {
        const artistTracks = playlist.filter(t => t.artist === track.artist).length;
        const hash = track.artist.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
        const followers = (Math.abs(hash % 900) + 100) + "K";
        
        return [
          track.artist,
          { name: track.artist, followers, image: track.cover, tracksCount: artistTracks }
        ];
      })
    ).values()
  );

  const playPlaylist = (pl) => {
    const matchedTrack = playlist.find(pl.filter);
    if (matchedTrack) {
      playTrack(matchedTrack.title);
    }
  };

  const playAlbum = (albumTitle) => {
    const matchedTrack = playlist.find(t => t.album === albumTitle);
    if (matchedTrack) {
      playTrack(matchedTrack.title);
    }
  };

  const playArtist = (artistName) => {
    const matchedTrack = playlist.find(t => t.artist === artistName);
    if (matchedTrack) {
      playTrack(matchedTrack.title);
    }
  };

  return (
    <>
      {/* Library Header Card */}
      <section className={`${styles.featuredBanner} ${styles.libBanner}`}>
        <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "radial-gradient(circle at 80% 50%, rgba(0, 229, 255, 0.15), transparent 50%)", zIndex: 0 }}></div>
        <div className={`${styles.bannerContent} ${styles.libBannerContent}`}>
          <div className="glass-panel" style={{ width: "100px", height: "100px", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, var(--accent-magenta) 0%, var(--accent-purple) 100%)", boxShadow: "0 8px 24px rgba(255, 0, 85, 0.3)", flexShrink: 0 }}>
            <Heart size={44} fill="white" color="white" />
          </div>
          <div>
            <div className={styles.bannerSubtitle}>PLAYLIST</div>
            <h1 className={styles.bannerTitle} style={{ fontSize: "36px", margin: "4px 0" }}>Liked Songs</h1>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "14px" }}>
              <span>{playlist.length} tracks</span>
              <span>•</span>
              <span className="text-gradient-cyan" style={{ fontWeight: 600 }}>Synced</span>
            </div>
          </div>
          <button className="btn btn-primary" style={{ marginLeft: "auto" }} onClick={() => playTrack(playlist[0]?.title)}>
            <Play size={16} fill="currentColor" style={{ marginRight: "8px" }} /> Play All
          </button>
        </div>
      </section>

      {/* Navigation Tabs */}
      <div className={styles.libTabsContainer}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="btn glass-panel"
            style={{
              padding: "10px 20px",
              borderRadius: "12px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "14px",
              fontWeight: "600",
              background: activeTab === tab.id ? "rgba(0, 229, 255, 0.08)" : "var(--bg-glass)",
              border: `1px solid ${activeTab === tab.id ? "var(--accent-cyan)" : "var(--border-glass)"}`,
              color: activeTab === tab.id ? "var(--accent-cyan)" : "var(--text-secondary)",
              transition: "all 0.3s"
            }}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
        {activeTab === "playlists" && (
          <button className="btn glass-panel" style={{ marginLeft: "auto", padding: "10px 16px", borderRadius: "12px", background: "var(--bg-glass-hover)", border: "1px solid var(--border-glass)", color: "var(--accent-cyan)", display: "flex", gap: "6px" }}>
            <Plus size={16} /> Create Playlist
          </button>
        )}
      </div>

      {/* Tab Contents */}
      <section style={{ marginTop: "10px" }}>
        {activeTab === "playlists" && (
          <div className={styles.grid}>
            {dynamicPlaylists.map((pl, i) => (
              <div 
                key={i} 
                className={`${styles.card} glass-panel`}
                onClick={() => playPlaylist(pl)}
                style={{ cursor: "pointer" }}
              >
                <div className={styles.cardImageWrapper}>
                  <img src={pl.cover} alt={pl.title} className={styles.cardImage} />
                  <div className={styles.playOverlay}>
                    <div className={styles.playButton}>
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className={styles.cardTitle}>{pl.title}</div>
                  <div className={styles.cardSubtitle}>{pl.tracks} tracks</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "albums" && (
          <div className={styles.grid}>
            {albums.map((al, i) => (
              <div 
                key={i} 
                className={`${styles.card} glass-panel`}
                onClick={() => playAlbum(al.title)}
                style={{ cursor: "pointer" }}
              >
                <div className={styles.cardImageWrapper}>
                  <img src={al.cover} alt={al.title} className={styles.cardImage} />
                  <div className={styles.playOverlay}>
                    <div className={styles.playButton}>
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className={styles.cardTitle}>{al.title}</div>
                  <div className={styles.cardSubtitle}>{al.artist}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "artists" && (
          <div className={styles.grid}>
            {artists.map((art, i) => (
              <div 
                key={i} 
                className={`${styles.card} glass-panel`} 
                style={{ alignItems: "center", textAlign: "center", cursor: "pointer" }}
                onClick={() => playArtist(art.name)}
              >
                <div className={styles.cardImageWrapper} style={{ borderRadius: "50%", width: "120px", height: "120px", margin: "0 auto 10px" }}>
                  <img src={art.image} alt={art.name} className={styles.trackImg || styles.cardImage} style={{ borderRadius: "50%" }} />
                  <div className={styles.playOverlay} style={{ borderRadius: "50%" }}>
                    <div className={styles.playButton}>
                      <Play size={24} fill="currentColor" />
                    </div>
                  </div>
                </div>
                <div>
                  <div className={styles.cardTitle}>{art.name}</div>
                  <div className={styles.cardSubtitle}>{art.followers} followers</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
