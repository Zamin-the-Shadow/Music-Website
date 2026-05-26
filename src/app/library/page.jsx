"use client";

import { useState } from "react";
import { Play, Heart, Music, Disc, Users, Plus, Trash2, ArrowLeft } from "lucide-react";
import styles from "../page.module.css";
import { useAudio } from "../../context/AudioContext";

export default function LibraryPage() {
  const { 
    playlist, 
    playTrack, 
    likedSongs, 
    customPlaylists, 
    createPlaylist, 
    deletePlaylist, 
    togglePlaylistItem,
    toggleLikeSong
  } = useAudio();

  const [activeTab, setActiveTab] = useState("playlists");
  const [isCreatingPlaylist, setIsCreatingPlaylist] = useState(false);
  const [newPlaylistTitle, setNewPlaylistTitle] = useState("");
  const [selectedPlaylistInfo, setSelectedPlaylistInfo] = useState(null);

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

  // Compute active tracks for selected playlist
  let selectedPlaylist = null;
  if (selectedPlaylistInfo) {
    if (selectedPlaylistInfo.type === "liked") {
      selectedPlaylist = {
        title: "Liked Songs",
        type: "liked",
        tracks: playlist.filter(t => likedSongs.includes(t.title))
      };
    } else if (selectedPlaylistInfo.type === "custom") {
      const plTracks = customPlaylists[selectedPlaylistInfo.title] || [];
      selectedPlaylist = {
        title: selectedPlaylistInfo.title,
        type: "custom",
        tracks: playlist.filter(t => plTracks.includes(t.title))
      };
    } else if (selectedPlaylistInfo.type === "dynamic") {
      const pl = dynamicPlaylists.find(p => p.title === selectedPlaylistInfo.title);
      selectedPlaylist = {
        title: selectedPlaylistInfo.title,
        type: "dynamic",
        tracks: pl ? playlist.filter(pl.filter) : []
      };
    } else if (selectedPlaylistInfo.type === "artist") {
      selectedPlaylist = {
        title: selectedPlaylistInfo.name,
        type: "artist",
        tracks: playlist.filter(t => t.artist === selectedPlaylistInfo.name)
      };
    } else if (selectedPlaylistInfo.type === "album") {
      selectedPlaylist = {
        title: selectedPlaylistInfo.title,
        type: "album",
        tracks: playlist.filter(t => t.album === selectedPlaylistInfo.title)
      };
    }
  }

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

  const playSelectedPlaylist = () => {
    if (selectedPlaylist && selectedPlaylist.tracks.length > 0) {
      playTrack(selectedPlaylist.tracks[0].title, selectedPlaylist.tracks);
    }
  };

  const playLikedSongs = () => {
    const likedTracks = playlist.filter(t => likedSongs.includes(t.title));
    if (likedTracks.length > 0) {
      playTrack(likedTracks[0].title, likedTracks);
    }
  };

  const playCustomPlaylist = (name) => {
    const plTracks = customPlaylists[name] || [];
    const queue = playlist.filter(t => plTracks.includes(t.title));
    if (queue.length > 0) {
      playTrack(queue[0].title, queue);
    }
  };

  const playPlaylist = (pl) => {
    const queue = playlist.filter(pl.filter);
    if (queue.length > 0) {
      playTrack(queue[0].title, queue);
    }
  };

  const playAlbum = (albumTitle) => {
    const queue = playlist.filter(t => t.album === albumTitle);
    if (queue.length > 0) {
      playTrack(queue[0].title, queue);
    }
  };

  const playArtist = (artistName) => {
    const queue = playlist.filter(t => t.artist === artistName);
    if (queue.length > 0) {
      playTrack(queue[0].title, queue);
    }
  };

  return (
    <>
      {/* Library Header Card */}
      {!selectedPlaylist ? (
        <section 
          className={`${styles.featuredBanner} ${styles.libBanner}`}
          onClick={() => setSelectedPlaylistInfo({ type: "liked" })}
          style={{ cursor: "pointer" }}
        >
          <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "radial-gradient(circle at 80% 50%, rgba(0, 229, 255, 0.15), transparent 50%)", zIndex: 0 }}></div>
          <div className={`${styles.bannerContent} ${styles.libBannerContent}`} style={{ zIndex: 1 }}>
            <div className="glass-panel" style={{ width: "100px", height: "100px", borderRadius: "20px", display: "flex", alignItems: "center", justifyContent: "center", background: "linear-gradient(135deg, var(--accent-magenta) 0%, var(--accent-purple) 100%)", boxShadow: "0 8px 24px rgba(255, 0, 85, 0.3)", flexShrink: 0 }}>
              <Heart size={44} fill="white" color="white" />
            </div>
            <div>
              <div className={styles.bannerSubtitle}>PLAYLIST</div>
              <h1 className={styles.bannerTitle} style={{ fontSize: "36px", margin: "4px 0" }}>Liked Songs</h1>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "14px" }}>
                <span>{likedSongs.length} tracks</span>
                <span>•</span>
                <span className="text-gradient-cyan" style={{ fontWeight: 600 }}>Synced</span>
              </div>
            </div>
            <button 
              className="btn btn-primary" 
              style={{ marginLeft: "auto" }} 
              onClick={(e) => {
                e.stopPropagation();
                playLikedSongs();
              }}
              disabled={likedSongs.length === 0}
            >
              <Play size={16} fill="currentColor" style={{ marginRight: "8px" }} /> Play All
            </button>
          </div>
        </section>
      ) : (
        <section className={`${styles.featuredBanner} ${styles.libBanner}`} style={{ position: "relative" }}>
          <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", background: "radial-gradient(circle at 80% 50%, rgba(0, 229, 255, 0.15), transparent 50%)", zIndex: 0 }}></div>
          <div className={`${styles.bannerContent} ${styles.libBannerContent}`} style={{ position: "relative", zIndex: 1, flexDirection: "row", alignItems: "flex-end" }}>
            <button 
              className="btn glass-panel" 
              onClick={() => setSelectedPlaylistInfo(null)}
              style={{
                position: "absolute",
                top: "-20px",
                left: "0px",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                padding: "8px 14px",
                borderRadius: "10px",
                fontSize: "12px",
                fontWeight: 600,
                background: "rgba(255, 255, 255, 0.08)",
                border: "1px solid var(--border-glass)",
                color: "var(--accent-cyan)",
                cursor: "pointer",
                transition: "all 0.2s"
              }}
            >
              <ArrowLeft size={14} /> Back to Library
            </button>
            
            <div 
              className="glass-panel" 
              style={{ 
                width: "100px", 
                height: "100px", 
                borderRadius: selectedPlaylist.type === "artist" ? "50%" : "20px", 
                display: "flex", 
                alignItems: "center", 
                justifyContent: "center", 
                background: selectedPlaylist.type === "liked"
                  ? "linear-gradient(135deg, var(--accent-magenta) 0%, var(--accent-purple) 100%)"
                  : selectedPlaylist.type === "artist"
                  ? "linear-gradient(135deg, rgba(189, 0, 255, 0.25) 0%, rgba(255, 0, 128, 0.25) 100%)"
                  : "linear-gradient(135deg, rgba(0, 229, 255, 0.25) 0%, rgba(189, 0, 255, 0.25) 100%)", 
                boxShadow: selectedPlaylist.type === "liked"
                  ? "0 8px 24px rgba(255, 0, 85, 0.3)"
                  : selectedPlaylist.type === "artist"
                  ? "0 8px 24px rgba(189, 0, 255, 0.2)"
                  : "0 8px 24px rgba(0, 240, 255, 0.2)",
                flexShrink: 0,
                marginTop: "24px",
                overflow: "hidden"
              }}
            >
              {selectedPlaylist.tracks.length > 0 ? (
                <img 
                  src={selectedPlaylist.tracks[0].cover} 
                  alt={selectedPlaylist.title} 
                  style={{ width: "100%", height: "100%", objectFit: "cover" }} 
                />
              ) : selectedPlaylist.type === "liked" ? (
                <Heart size={44} fill="white" color="white" />
              ) : selectedPlaylist.type === "artist" ? (
                <Users size={44} color="white" />
              ) : (
                <Disc size={44} color="white" />
              )}
            </div>
            <div style={{ marginTop: "24px" }}>
              <div className={styles.bannerSubtitle}>
                {selectedPlaylist.type === "artist" ? "ARTIST" : selectedPlaylist.type === "album" ? "ALBUM" : "PLAYLIST"}
              </div>
              <h1 className={styles.bannerTitle} style={{ fontSize: "32px", margin: "4px 0" }}>{selectedPlaylist.title}</h1>
              <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--text-secondary)", fontSize: "14px" }}>
                <span>{selectedPlaylist.tracks.length} tracks</span>
                <span>•</span>
                <span className="text-gradient-cyan" style={{ fontWeight: 600 }}>
                  {selectedPlaylist.type === "liked" 
                    ? "Favorites" 
                    : selectedPlaylist.type === "custom" 
                    ? "Custom Playlist" 
                    : selectedPlaylist.type === "artist"
                    ? "Artist Discography"
                    : selectedPlaylist.type === "album"
                    ? "Album Tracks"
                    : "System Playlist"}
                </span>
              </div>
            </div>
            <button 
              className="btn btn-primary" 
              style={{ marginLeft: "auto", marginTop: "24px" }} 
              onClick={playSelectedPlaylist}
              disabled={selectedPlaylist.tracks.length === 0}
            >
              <Play size={16} fill="currentColor" style={{ marginRight: "8px" }} /> Play All
            </button>
          </div>
        </section>
      )}

      {/* Selected Playlist Track List Details View */}
      {selectedPlaylist ? (
        <section style={{ marginTop: "24px" }}>
          <div className={styles.sectionTitle}>Tracks</div>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {selectedPlaylist.tracks.length > 0 ? (
              selectedPlaylist.tracks.map((track, i) => (
                <div 
                  key={i} 
                  className="glass-panel"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "16px",
                    padding: "12px 18px",
                    borderRadius: "14px",
                    background: "rgba(255, 255, 255, 0.02)",
                    border: "1px solid var(--border-glass)",
                    transition: "all 0.3s ease"
                  }}
                >
                  <span style={{ fontSize: "14px", fontWeight: 600, color: "var(--text-secondary)", minWidth: "24px" }}>{i + 1}</span>
                  <img src={track.cover} alt="Cover" style={{ width: "46px", height: "46px", borderRadius: "8px", objectFit: "cover" }} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: "16px", fontWeight: 600, color: "white", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{track.title}</div>
                    <div style={{ fontSize: "13px", color: "var(--text-secondary)", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{track.artist} • {track.album}</div>
                  </div>
                  
                  <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    {/* Play track button */}
                    <button
                      className="btn btn-primary"
                      onClick={() => playTrack(track.title, selectedPlaylist.tracks)}
                      style={{
                        width: "36px",
                        height: "36px",
                        borderRadius: "50%",
                        padding: 0,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      }}
                    >
                      <Play size={16} fill="currentColor" style={{ marginLeft: "2px" }} />
                    </button>

                    {/* Remove item button */}
                    {selectedPlaylist.type === "liked" && (
                      <button
                        className="btn"
                        onClick={() => toggleLikeSong(track.title)}
                        style={{ padding: "8px", color: "var(--accent-magenta)" }}
                        title="Remove from Favorites"
                      >
                        <Heart size={18} fill="var(--accent-magenta)" color="var(--accent-magenta)" style={{ filter: "drop-shadow(0 0 4px var(--accent-magenta))" }} />
                      </button>
                    )}

                    {selectedPlaylist.type === "custom" && (
                      <button
                        className="btn"
                        onClick={() => togglePlaylistItem(selectedPlaylist.title, track.title)}
                        style={{ padding: "8px", color: "rgba(255,255,255,0.4)", cursor: "pointer" }}
                        onMouseEnter={(e) => { e.currentTarget.style.color = "var(--accent-magenta)"; }}
                        onMouseLeave={(e) => { e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                        title="Remove from Playlist"
                      >
                        <Trash2 size={18} />
                      </button>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <div className="glass-panel" style={{ textAlign: "center", padding: "40px 20px", color: "var(--text-secondary)", fontSize: "14px", fontStyle: "italic", borderRadius: "14px" }}>
                This playlist is empty. Add songs to it from the "Up Next" player menu!
              </div>
            )}
          </div>
        </section>
      ) : (
        <>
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
              isCreatingPlaylist ? (
                <div style={{ marginLeft: "auto", display: "flex", gap: "8px", alignItems: "center" }}>
                  <input
                    type="text"
                    placeholder="Playlist name..."
                    value={newPlaylistTitle}
                    onChange={(e) => setNewPlaylistTitle(e.target.value)}
                    style={{
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid var(--border-glass)",
                      borderRadius: "10px",
                      color: "white",
                      padding: "8px 12px",
                      fontSize: "13px",
                      outline: "none"
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        if (newPlaylistTitle.trim()) {
                          createPlaylist(newPlaylistTitle.trim());
                          setNewPlaylistTitle("");
                          setIsCreatingPlaylist(false);
                        }
                      }
                    }}
                  />
                  <button
                    className="btn btn-primary"
                    style={{ padding: "8px 14px", borderRadius: "10px" }}
                    onClick={() => {
                      if (newPlaylistTitle.trim()) {
                        createPlaylist(newPlaylistTitle.trim());
                        setNewPlaylistTitle("");
                        setIsCreatingPlaylist(false);
                      }
                    }}
                  >
                    Create
                  </button>
                  <button
                    className="btn glass-panel"
                    style={{ padding: "8px 14px", borderRadius: "10px", color: "var(--text-secondary)" }}
                    onClick={() => {
                      setIsCreatingPlaylist(false);
                      setNewPlaylistTitle("");
                    }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button 
                  className="btn glass-panel" 
                  style={{ marginLeft: "auto", padding: "10px 16px", borderRadius: "12px", background: "var(--bg-glass-hover)", border: "1px solid var(--border-glass)", color: "var(--accent-cyan)", display: "flex", gap: "6px" }}
                  onClick={() => setIsCreatingPlaylist(true)}
                >
                  <Plus size={16} /> Create Playlist
                </button>
              )
            )}
          </div>

          {/* Tab Contents */}
          <section style={{ marginTop: "10px" }}>
            {activeTab === "playlists" && (
              <div className={styles.grid}>
                {/* Liked Songs Playlist Card */}
                <div 
                  className={`${styles.card} glass-panel`}
                  style={{ cursor: "pointer" }}
                  onClick={() => setSelectedPlaylistInfo({ type: "liked" })}
                >
                  <div className={styles.cardImageWrapper}>
                    <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, var(--accent-magenta) 0%, var(--accent-purple) 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Heart size={48} fill="white" color="white" />
                    </div>
                    <div className={styles.playOverlay}>
                      <div className={styles.playButton} onClick={(e) => { e.stopPropagation(); playLikedSongs(); }}>
                        <Play size={24} fill="currentColor" />
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className={styles.cardTitle}>Liked Songs</div>
                    <div className={styles.cardSubtitle}>{likedSongs.length} tracks</div>
                  </div>
                </div>

                {/* Custom Playlists */}
                {Object.keys(customPlaylists).map((plName) => {
                  const plTracks = customPlaylists[plName] || [];
                  return (
                    <div 
                      key={plName} 
                      className={`${styles.card} glass-panel`}
                      style={{ cursor: "pointer", position: "relative" }}
                      onClick={() => setSelectedPlaylistInfo({ type: "custom", title: plName })}
                    >
                      <div className={styles.cardImageWrapper}>
                        <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg, rgba(0, 229, 255, 0.15) 0%, rgba(189, 0, 255, 0.15) 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Music size={48} color="rgba(255,255,255,0.4)" />
                        </div>
                        <div className={styles.playOverlay}>
                          <div className={styles.playButton} onClick={(e) => { e.stopPropagation(); playCustomPlaylist(plName); }}>
                            <Play size={24} fill="currentColor" />
                          </div>
                        </div>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", marginTop: "auto" }}>
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <div className={styles.cardTitle} style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{plName}</div>
                          <div className={styles.cardSubtitle}>{plTracks.length} tracks</div>
                        </div>
                        {/* Remove Playlist button */}
                        <button
                          className="btn"
                          onClick={(e) => {
                            e.stopPropagation();
                            deletePlaylist(plName);
                            // If the deleted playlist is currently active in detail view, reset selectedPlaylistInfo
                            if (selectedPlaylistInfo?.type === "custom" && selectedPlaylistInfo?.title === plName) {
                              setSelectedPlaylistInfo(null);
                            }
                          }}
                          style={{ padding: "6px", opacity: 0.6, transition: "all 0.2s", cursor: "pointer" }}
                          onMouseEnter={(e) => { e.currentTarget.style.opacity = "1"; e.currentTarget.style.color = "var(--accent-magenta)"; }}
                          onMouseLeave={(e) => { e.currentTarget.style.opacity = "0.6"; e.currentTarget.style.color = "inherit"; }}
                          title="Delete Playlist"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* System Playlists */}
                {dynamicPlaylists.map((pl, i) => (
                  <div 
                    key={i} 
                    className={`${styles.card} glass-panel`}
                    onClick={() => setSelectedPlaylistInfo({ type: "dynamic", title: pl.title })}
                    style={{ cursor: "pointer" }}
                  >
                    <div className={styles.cardImageWrapper}>
                      <img src={pl.cover} alt={pl.title} className={styles.cardImage} />
                      <div className={styles.playOverlay}>
                        <div className={styles.playButton} onClick={(e) => { e.stopPropagation(); playPlaylist(pl); }}>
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
                    onClick={() => setSelectedPlaylistInfo({ type: "album", title: al.title })}
                    style={{ cursor: "pointer" }}
                  >
                    <div className={styles.cardImageWrapper}>
                      <img src={al.cover} alt={al.title} className={styles.cardImage} />
                      <div className={styles.playOverlay}>
                        <div className={styles.playButton} onClick={(e) => { e.stopPropagation(); playAlbum(al.title); }}>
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
                    onClick={() => setSelectedPlaylistInfo({ type: "artist", name: art.name })}
                  >
                    <div className={styles.cardImageWrapper} style={{ borderRadius: "50%", width: "120px", height: "120px", margin: "0 auto 10px" }}>
                      <img src={art.image} alt={art.name} className={styles.trackImg || styles.cardImage} style={{ borderRadius: "50%", width: "100%", height: "100%", objectFit: "cover" }} />
                      <div className={styles.playOverlay} style={{ borderRadius: "50%" }}>
                        <div className={styles.playButton} onClick={(e) => { e.stopPropagation(); playArtist(art.name); }}>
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
      )}
    </>
  );
}
