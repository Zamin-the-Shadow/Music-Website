"use client";

import { Play, Pause } from "lucide-react";
import styles from "./page.module.css";
import { useAudio } from "../context/AudioContext";

export default function HomePage() {
  const { playTrack, playlist, isPlaying, currentTrack, togglePlay } = useAudio();

  const isTrendingPlaying = isPlaying && currentTrack?.title === "Amplifier";

  const handleListenNow = () => {
    if (currentTrack?.title === "Amplifier") {
      togglePlay();
    } else {
      playTrack("Amplifier");
    }
  };

  return (
    <>
      {/* Featured Banner */}
      <section className={styles.featuredBanner}>
        <img src="/cover1.png" alt="Featured Cover" className={styles.bannerImage} />
        <div className={styles.bannerOverlay}></div>
        <div className={styles.bannerContent}>
          <div className={styles.bannerSubtitle}>TRENDING NOW</div>
          <h1 className={styles.bannerTitle}>Neon Nights <br/> <span className="text-gradient-cyan">Cyber Mix</span></h1>
          <button className="btn btn-primary" onClick={handleListenNow}>
            {isTrendingPlaying ? (
              <><Pause size={16} style={{marginRight: '8px'}} fill="currentColor" /> Pause</>
            ) : (
              <><Play size={16} style={{marginRight: '8px'}} fill="currentColor" /> Listen Now</>
            )}
          </button>
        </div>
      </section>

      {/* Curated For You */}
      <section>
        <div className={styles.sectionTitle}>
          <span>Curated For You</span>
          <span className={styles.seeAll}>See All</span>
        </div>
        <div className={styles.grid}>
          {playlist.map((track, i) => (
            <div 
              key={i} 
              className={`${styles.card} glass-panel`} 
              onClick={() => playTrack(track.title)} 
              style={{ cursor: "pointer" }}
            >
              <div className={styles.cardImageWrapper}>
                <img src={track.cover} alt={track.title} className={styles.cardImage} />
                <div className={styles.playOverlay}>
                  <div className={styles.playButton}>
                    <Play size={24} fill="currentColor" />
                  </div>
                </div>
              </div>
              <div>
                <div className={styles.cardTitle}>{track.title}</div>
                <div className={styles.cardSubtitle}>{track.artist}</div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
