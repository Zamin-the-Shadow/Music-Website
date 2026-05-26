"use client";

import { useRef, useEffect, useState } from "react";
import { useAudio } from "../context/AudioContext";
import { Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, Heart, Plus, ListPlus, Check } from "lucide-react";
import styles from "../app/page.module.css";

export default function Player() {
  const {
    currentTrack,
    currentQueue,
    isPlaying,
    currentTime,
    duration,
    isShuffle,
    isRepeat,
    isZenMode,
    showVisualizer,
    neonGlow,
    backgroundAnim,
    likedSongs,
    customPlaylists,
    toggleLikeSong,
    createPlaylist,
    addToPlaylist,
    togglePlaylistItem,
    setIsShuffle,
    setIsRepeat,
    setIsZenMode,
    togglePlay,
    handleNext,
    handlePrev,
    seekTo,
    playlist,
    playTrack,
    analyserRef
  } = useAudio();

  const [activePlaylistAddTrack, setActivePlaylistAddTrack] = useState(null);
  const [newPlaylistName, setNewPlaylistName] = useState("");

  // DOM Refs for sidebar visualizer
  const pathRef1 = useRef(null);
  const pathRef2 = useRef(null);
  const pathRef3 = useRef(null);

  // DOM Refs for Zen fullscreen overlay visualizer & breathing focus orb
  const zenPathRef1 = useRef(null);
  const zenPathRef2 = useRef(null);
  const zenPathRef3 = useRef(null);
  const orbRef = useRef(null);
  const canvasRef = useRef(null);
  const particlesRef = useRef(null);
  const smoothedAudioRef = useRef({ bass: 0.08, mid: 0.08, treble: 0.04, volume: 0.08 });

  // Sync state values to Refs to prevent stale closures in the requestAnimationFrame loop
  const isPlayingRef = useRef(isPlaying);
  const analyserRefCurrent = useRef(null);
  const backgroundAnimRef = useRef(backgroundAnim);
  const neonGlowRef = useRef(neonGlow);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    analyserRefCurrent.current = analyserRef?.current;
  }, [analyserRef]);

  useEffect(() => {
    backgroundAnimRef.current = backgroundAnim;
  }, [backgroundAnim]);

  useEffect(() => {
    neonGlowRef.current = neonGlow;
  }, [neonGlow]);

  // Continuous high-performance animation game-loop
  useEffect(() => {
    let frameId;
    let lastTime = Date.now();
    let accumulatedTime = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);

      const analyser = analyserRefCurrent.current;
      const isPlayingActive = isPlayingRef.current;

      // Auto-wake/resume the Web Audio context if browser sandbox or seeks suspended it
      if (analyser && analyser.context && analyser.context.state === "suspended") {
        analyser.context.resume().catch(() => {});
      }

      // Safe fallback data structures
      const bufferLength = analyser ? analyser.frequencyBinCount : 32;
      const dataArray = new Uint8Array(bufferLength);
      if (analyser) {
        analyser.getByteFrequencyData(dataArray);
      }

      const hasSignal = analyser && dataArray.reduce((acc, val) => acc + val, 0) > 0;
      
      const now = Date.now();
      const delta = now - lastTime;
      lastTime = now;

      if (backgroundAnimRef.current) {
        accumulatedTime += delta * 0.0035;
      }
      const time = accumulatedTime;

      // Normalized coordinates
      const svgWidth = 240;
      const svgHeight = 50;
      const midY = svgHeight / 2;

      // Dynamic amplitude and wave frequency based on playback state and audio signal
      let amplitude = 18; // baseline amplitude height
      let waveFrequency = 1.6; // baseline wave crest frequency

      if (isPlayingActive) {
        if (hasSignal) {
          const averageVolume = dataArray.reduce((acc, val) => acc + val, 0) / bufferLength;
          amplitude = 8 + (averageVolume / 255) * 42; // dynamic height scaling

          const highVolume = dataArray.slice(16).reduce((acc, val) => acc + val, 0) / 16;
          waveFrequency = 1.3 + (highVolume / 255) * 2.5; // crest shifting based on treble
        } else {
          // Fallback smooth breathing wave when loading or seeking
          const breathe = Math.sin(time * 1.5);
          amplitude = 18 + breathe * 5;
        }
      } else {
        // Paused state: very slow, gentle resting heartbeat wave (never completely flat)
        amplitude = 1.5;
        waveFrequency = 0.8;
      }

      // Generate paths for three overlapping glowing sinusoidal waves
      let d1 = `M 0 ${midY}`;
      let d2 = `M 0 ${midY}`;
      let d3 = `M 0 ${midY}`;

      const segments = 80; // High resolution path definition

      for (let i = 0; i <= segments; i++) {
        const xNorm = i / segments;
        const x = xNorm * Math.PI * 2;
        const px = xNorm * svgWidth;

        // Tapered sinusoidal envelope (0 at edges, 1 in center) for floating look
        const envelope = Math.sin(xNorm * Math.PI);

        // Wave 1: Main Glowing Cyan Wave
        const sin1 = Math.sin(x * waveFrequency - time * 2.5);
        const cos1 = Math.cos(x * waveFrequency * 2.2 + time * 1.2) * 0.25;
        const py1 = midY + amplitude * (sin1 + cos1) * envelope;
        d1 += ` L ${px} ${py1}`;

        // Wave 2: Semi-transparent Supporting Purple Wave (Phase shifted, smaller amplitude)
        const sin2 = Math.sin(x * waveFrequency * 1.2 + time * 1.8 + Math.PI / 3.5);
        const py2 = midY + (amplitude * 0.65) * sin2 * envelope;
        d2 += ` L ${px} ${py2}`;

        // Wave 3: Ambient Deep Magenta Wave (Opposite phase shift, small amplitude)
        const sin3 = Math.cos(x * waveFrequency * 0.85 - time * 2.0 - Math.PI / 4.5);
        const py3 = midY + (amplitude * 0.45) * sin3 * envelope;
        d3 += ` L ${px} ${py3}`;
      }

      // Fast direct DOM property updates for Sidebar visualizer (avoids React render lag entirely!)
      if (pathRef1.current) pathRef1.current.setAttribute("d", d1);
      if (pathRef2.current) pathRef2.current.setAttribute("d", d2);
      if (pathRef3.current) pathRef3.current.setAttribute("d", d3);

      // Fast direct DOM property updates for Fullscreen Zen Mode visualizer
      if (zenPathRef1.current) zenPathRef1.current.setAttribute("d", d1);
      if (zenPathRef2.current) zenPathRef2.current.setAttribute("d", d2);
      if (zenPathRef3.current) zenPathRef3.current.setAttribute("d", d3);

      // Pulsate the central focus glassmorphic orb in sync with averageVolume / amplitude
      if (orbRef.current) {
        const scaleVal = 1.0 + (amplitude / 100) * 0.42;
        orbRef.current.style.transform = `translate(-50%, -50%) scale(${scaleVal})`;
        orbRef.current.style.boxShadow = neonGlowRef.current
          ? `0 0 ${40 + amplitude * 1.6}px rgba(0, 240, 255, ${0.22 + (amplitude / 100) * 0.45}), inset 0 0 25px rgba(0, 240, 255, 0.2)`
          : "inset 0 0 25px rgba(255, 255, 255, 0.1)";
      }

      // 🌊 Canvas Fluid Wave rendering in Zen Mode
      const canvas = canvasRef.current;
      if (canvas) {
        const rect = canvas.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }

        const ctx = canvas.getContext("2d");
        if (ctx) {
          let bass = 0;
          let mid = 0;
          let treble = 0;
          let volume = 0;

          if (analyser && isPlayingActive) {
            const bufferLength = analyser.frequencyBinCount;
            const dataArray = new Uint8Array(bufferLength);
            analyser.getByteFrequencyData(dataArray);

            let rawBass = 0;
            let rawMid = 0;
            let rawTreble = 0;

            for (let i = 0; i < 4; i++) rawBass += dataArray[i];
            rawBass = rawBass / 4 / 255;

            for (let i = 4; i < 12; i++) rawMid += dataArray[i];
            rawMid = rawMid / 8 / 255;

            for (let i = 12; i < 32; i++) rawTreble += dataArray[i];
            rawTreble = rawTreble / 20 / 255;

            let rawVolume = dataArray.reduce((acc, val) => acc + val, 0) / bufferLength / 255;

            const s = smoothedAudioRef.current;
            s.bass += (rawBass - s.bass) * 0.15;
            s.mid += (rawMid - s.mid) * 0.15;
            s.treble += (rawTreble - s.treble) * 0.15;
            s.volume += (rawVolume - s.volume) * 0.15;

            bass = s.bass;
            mid = s.mid;
            treble = s.treble;
            volume = s.volume;
          } else {
            const t = Date.now() * 0.0015;
            bass = 0.08 + Math.sin(t) * 0.03;
            mid = 0.08 + Math.cos(t * 0.8) * 0.03;
            treble = 0.04 + Math.sin(t * 1.2) * 0.02;
            volume = 0.08;

            if (smoothedAudioRef.current) {
                smoothedAudioRef.current.bass = bass;
                smoothedAudioRef.current.mid = mid;
                smoothedAudioRef.current.treble = treble;
                smoothedAudioRef.current.volume = volume;
            }
          }

          ctx.clearRect(0, 0, width, height);

          // Render fluid waves
          const time = Date.now() * 0.0018 * (1.0 + volume * 0.6);
          const ribbons = [
            {
              color1: 'rgba(0, 240, 255, 0.45)', // Neon Cyan
              color2: 'rgba(189, 0, 255, 0.25)', // Neon Violet
              threadsCount: 9,
              spacing: 12,
              offsetPhase: 0,
              amplitudeScale: 1.0,
              frequencyScale: 0.95,
              speedScale: 1.0
            },
            {
              color1: 'rgba(255, 0, 128, 0.45)', // Hot Pink
              color2: 'rgba(189, 0, 255, 0.35)', // Purple
              threadsCount: 11,
              spacing: 16,
              offsetPhase: Math.PI / 3,
              amplitudeScale: 0.85,
              frequencyScale: 1.15,
              speedScale: -0.85
            },
            {
              color1: 'rgba(0, 240, 255, 0.25)',
              color2: 'rgba(255, 255, 255, 0.45)', // Shimmer white
              threadsCount: 7,
              spacing: 8,
              offsetPhase: -Math.PI / 4,
              amplitudeScale: 0.65,
              frequencyScale: 1.45,
              speedScale: 1.2
            }
          ];

          ribbons.forEach((ribbon, rIdx) => {
            for (let tIdx = 0; tIdx < ribbon.threadsCount; tIdx++) {
              const threadOffset = tIdx * ribbon.spacing - (ribbon.threadsCount * ribbon.spacing) / 2;
              const alpha = (1.0 - Math.abs(tIdx - ribbon.threadsCount / 2) / (ribbon.threadsCount / 2)) * (0.16 + mid * 0.15);
              
              ctx.beginPath();
              ctx.lineWidth = 1.0 + treble * 2.0;

              const grad = ctx.createLinearGradient(0, 0, width, 0);
              grad.addColorStop(0, 'rgba(0,0,0,0)');
              grad.addColorStop(0.2, ribbon.color1);
              grad.addColorStop(0.5, ribbon.color2);
              grad.addColorStop(0.8, ribbon.color1);
              grad.addColorStop(1, 'rgba(0,0,0,0)');

              ctx.strokeStyle = grad;
              ctx.globalAlpha = alpha;
              ctx.shadowBlur = neonGlowRef.current ? 12 + bass * 18 : 0;
              ctx.shadowColor = rIdx === 1 ? '#ff0080' : '#00f0ff';

              const step = isPlayingActive ? 12 : 4;
              for (let x = 0; x <= width + step; x += step) {
                const drawX = Math.min(x, width);
                const xNorm = drawX / width;
                const t = time * ribbon.speedScale;
                const p = xNorm * Math.PI * 2 * ribbon.frequencyScale + ribbon.offsetPhase + tIdx * 0.05;

                const w1 = Math.sin(p - t) * 60;
                const w2 = Math.cos(p * 2.2 + t * 0.8) * 25;
                const w3 = Math.sin(p * 3.7 - t * 1.2) * 12;

                const jitter = isPlayingActive 
                  ? Math.sin(xNorm * 120 + time * 12) * 1.5 * treble 
                  : Math.sin(xNorm * 120 + time * 12) * 6 * treble;
                
                const rawWave = (w1 + w2 + w3) / 97;
                const amp = (50 + bass * 140) * ribbon.amplitudeScale;
                const env = Math.sin(xNorm * Math.PI);

                const y = height / 2 + rawWave * amp * env + threadOffset * (1.0 + mid * 1.8) + jitter;

                if (drawX === 0) {
                  ctx.moveTo(drawX, y);
                } else {
                  ctx.lineTo(drawX, y);
                }
              }
              ctx.stroke();
            }
          });

          // Draw floating particles moving along the wave
          if (!particlesRef.current) {
            particlesRef.current = Array.from({ length: 90 }, () => ({
              x: Math.random() * width,
              y: Math.random() * height,
              size: Math.random() * 2.2 + 0.6,
              speedX: Math.random() * 1.4 + 0.4,
              offsetY: (Math.random() - 0.5) * 140,
              color: Math.random() > 0.4 ? '#00f0ff' : '#ff0080',
              alpha: Math.random() * 0.6 + 0.25,
              phase: Math.random() * Math.PI * 2
            }));
          }

          const particles = particlesRef.current;
          particles.forEach(p => {
            if (backgroundAnimRef.current) {
              p.x += p.speedX * (1.0 + volume * 2.2);
              p.phase += 0.015;

              if (p.x > width) {
                p.x = 0;
                p.offsetY = (Math.random() - 0.5) * 160;
                p.size = Math.random() * 2.5 + 0.6;
                p.speedX = Math.random() * 1.4 + 0.4;
              }
            }

            const xNorm = p.x / width;
            const t = time * 0.8;
            const pVal = xNorm * Math.PI * 2 * 1.0;
            const w1 = Math.sin(pVal - t) * 60;
            const w2 = Math.cos(pVal * 2.2 + t * 0.8) * 25;
            const w3 = Math.sin(pVal * 3.7 - t * 1.2) * 12;
            const rawWave = (w1 + w2 + w3) / 97;
            const amp = 50 + bass * 140;
            const env = Math.sin(xNorm * Math.PI);
            const waveY = height / 2 + rawWave * amp * env;

            const y = waveY + p.offsetY + Math.sin(p.phase) * 12;

            ctx.beginPath();
            ctx.arc(p.x, y, p.size * (1.0 + bass * 0.6), 0, Math.PI * 2);
            ctx.fillStyle = p.color;
            ctx.globalAlpha = p.alpha * (0.6 + bass * 0.4);
            ctx.shadowBlur = neonGlowRef.current ? p.size * 3.5 : 0;
            ctx.shadowColor = p.color;
            ctx.fill();
          });
        }
      }
    };

    animate();

    return () => cancelAnimationFrame(frameId);
  }, []);

  const formatTime = (secs) => {
    if (isNaN(secs)) return "0:00";
    const minutes = Math.floor(secs / 60);
    const seconds = Math.floor(secs % 60);
    return `${minutes}:${seconds < 10 ? "0" : ""}${seconds}`;
  };

  const upNextTracks = currentQueue.filter((track) => track.title !== currentTrack.title);

  return (
    <aside className={`${styles.rightPanel} glass-panel`}>
      <div className={styles.nowPlayingCard}>
        <div className={styles.npImageWrapper}>
          <img src={currentTrack.cover} alt="Now Playing" className={styles.npImage} />
        </div>
        <div className={styles.npInfo}>
          <div className={styles.npTitle}>{currentTrack.title}</div>
          <div className={styles.npArtist}>{currentTrack.artist} • {currentTrack.album}</div>
        </div>

        {/* Real-time, continuous glowing sinusoidal wave visualizer */}
        {showVisualizer && (
          <div className={styles.visualizerContainer}>
            <svg width="100%" height="50" viewBox="0 0 240 50" fill="none" style={{ overflow: "visible" }}>
              <defs>
                {/* High-fidelity color gradients */}
                <linearGradient id="cyanGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(0, 240, 255, 0.25)" />
                  <stop offset="50%" stopColor="rgba(0, 240, 255, 1)" />
                  <stop offset="100%" stopColor="rgba(0, 240, 255, 0.25)" />
                </linearGradient>
                <linearGradient id="purpleGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(189, 0, 255, 0.1)" />
                  <stop offset="50%" stopColor="rgba(189, 0, 255, 0.85)" />
                  <stop offset="100%" stopColor="rgba(189, 0, 255, 0.1)" />
                </linearGradient>
                <linearGradient id="magentaGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(255, 0, 128, 0.05)" />
                  <stop offset="50%" stopColor="rgba(255, 0, 128, 0.65)" />
                  <stop offset="100%" stopColor="rgba(255, 0, 128, 0.05)" />
                </linearGradient>
              </defs>

              {/* Ambient Background Wave: Magenta */}
              <path 
                ref={pathRef3} 
                d="M 0 25 L 240 25" 
                stroke="url(#magentaGlow)" 
                strokeWidth="1.5" 
                strokeLinecap="round" 
                fill="none" 
              />

              {/* Midlayer Supporting Wave: Purple */}
              <path 
                ref={pathRef2} 
                d="M 0 25 L 240 25" 
                stroke="url(#purpleGlow)" 
                strokeWidth="2" 
                strokeLinecap="round" 
                fill="none" 
              />

              {/* Foreground Primary Wave: Glowing Cyan */}
              <path 
                ref={pathRef1} 
                d="M 0 25 L 240 25" 
                stroke="url(#cyanGlow)" 
                strokeWidth="3.5" 
                strokeLinecap="round" 
                fill="none" 
                style={{ filter: "drop-shadow(0px 0px 5px rgba(0, 240, 255, 0.75))" }}
              />
            </svg>
          </div>
        )}

        <div className={styles.progressBar}>
          <div className={styles.timeInfo}>
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
          <div 
            className={styles.progressTrack}
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const percent = clickX / rect.width;
              seekTo(percent * duration);
            }}
            style={{ cursor: "pointer" }}
          >
            <div 
              className={styles.progressFill} 
              style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className={styles.controls}>
          <button 
            className="btn" 
            onClick={() => setIsShuffle(!isShuffle)}
            style={{ position: "relative" }}
          >
            <Shuffle size={20} color={isShuffle ? "var(--accent-cyan)" : "var(--text-secondary)"} />
            {isShuffle && <div style={{ position: "absolute", bottom: "-2px", left: "50%", transform: "translateX(-50%)", width: "4px", height: "4px", borderRadius: "50%", background: "var(--accent-cyan)" }} />}
          </button>
          <button className="btn" onClick={handlePrev}><SkipBack size={24} /></button>
          <button className={styles.mainPlayBtn} onClick={togglePlay}>
            {isPlaying ? (
              <Pause size={22} fill="currentColor" stroke="currentColor" />
            ) : (
              <Play size={22} fill="currentColor" stroke="currentColor" style={{ marginLeft: "2px" }} />
            )}
          </button>
          <button className="btn" onClick={handleNext}><SkipForward size={24} /></button>
          <button 
            className="btn" 
            onClick={() => setIsRepeat(!isRepeat)}
            style={{ position: "relative" }}
          >
            <Repeat size={20} color={isRepeat ? "var(--accent-cyan)" : "var(--text-secondary)"} />
            {isRepeat && <div style={{ position: "absolute", bottom: "-2px", left: "50%", transform: "translateX(-50%)", width: "4px", height: "4px", borderRadius: "50%", background: "var(--accent-cyan)" }} />}
          </button>
        </div>
      </div>

      <div className={styles.topTracksList}>
        <div className={styles.sectionTitle} style={{fontSize: '18px', marginTop: 0}}>Up Next</div>
        
        {upNextTracks.map((track, i) => (
          <div 
            key={i} 
            className={styles.trackItem}
            onClick={() => playTrack(track.title, currentQueue)}
            style={{ cursor: "pointer", position: "relative" }}
          >
            <img src={track.cover} alt="Track" className={styles.trackImg} />
            <div className={styles.trackInfo}>
              <span className={styles.trackName}>{track.title}</span>
              <span className={styles.trackDuration}>{track.artist}</span>
            </div>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {/* Add to Playlist button */}
              <button
                className="btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePlaylistAddTrack(activePlaylistAddTrack === track.title ? null : track.title);
                }}
                style={{ padding: '4px', opacity: 0.8, transition: 'all 0.2s' }}
                onMouseEnter={(e) => e.currentTarget.style.opacity = '1'}
                onMouseLeave={(e) => e.currentTarget.style.opacity = '0.8'}
                title="Add to Playlist"
              >
                <ListPlus size={16} color="var(--text-secondary)" />
              </button>

              {/* Heart button */}
              {(() => {
                const isLiked = likedSongs.includes(track.title);
                return (
                  <button
                    className="btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLikeSong(track.title);
                    }}
                    style={{ padding: '4px' }}
                    title={isLiked ? "Remove from Favorites" : "Add to Favorites"}
                  >
                    <Heart 
                      size={16} 
                      color={isLiked ? "var(--accent-magenta)" : "var(--text-secondary)"} 
                      fill={isLiked ? "var(--accent-magenta)" : "none"}
                      style={{ 
                        filter: isLiked && neonGlow ? "drop-shadow(0px 0px 4px var(--accent-magenta))" : "none", 
                        transition: 'all 0.2s' 
                      }}
                    />
                  </button>
                );
              })()}

              {/* Glassmorphic popover dropdown */}
              {activePlaylistAddTrack === track.title && (
                <div 
                  onClick={(e) => e.stopPropagation()} // Prevent clicking items in dropdown from playing track
                  className="glass-panel"
                  style={{
                    position: 'absolute',
                    right: '0px',
                    top: '36px',
                    width: '210px',
                    background: 'rgba(10, 15, 30, 0.96)',
                    backdropFilter: 'blur(20px)',
                    border: '1px solid var(--border-glass)',
                    borderRadius: '12px',
                    padding: '12px',
                    zIndex: 9999,
                    boxShadow: '0 10px 25px rgba(0,0,0,0.6)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '8px'
                  }}
                >
                  <div style={{ fontSize: '10px', fontWeight: 700, color: 'var(--accent-cyan)', letterSpacing: '0.5px' }}>ADD TO PLAYLIST</div>
                  
                  {/* List existing custom playlists */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', maxHeight: '100px', overflowY: 'auto', paddingRight: '4px' }}>
                    {Object.keys(customPlaylists).length > 0 ? (
                      Object.keys(customPlaylists).map((plName) => {
                        const isAdded = customPlaylists[plName].includes(track.title);
                        return (
                          <button
                            key={plName}
                            onClick={() => togglePlaylistItem(plName, track.title)}
                            style={{
                              background: isAdded ? 'rgba(0, 229, 255, 0.08)' : 'rgba(255,255,255,0.03)',
                              border: isAdded ? '1px solid rgba(0, 229, 255, 0.2)' : '1px solid transparent',
                              color: isAdded ? 'var(--accent-cyan)' : 'var(--text-primary)',
                              padding: '6px 8px',
                              borderRadius: '6px',
                              fontSize: '11px',
                              cursor: 'pointer',
                              textAlign: 'left',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              width: '100%',
                              transition: 'all 0.2s'
                            }}
                          >
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '140px' }}>{plName}</span>
                            {isAdded && <Check size={10} />}
                          </button>
                        );
                      })
                    ) : (
                      <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontStyle: 'italic', padding: '4px' }}>No custom playlists</span>
                    )}
                  </div>

                  <hr style={{ border: "none", borderBottom: "1px solid var(--border-glass)", margin: "4px 0" }} />

                  {/* Create new playlist input */}
                  <div style={{ display: 'flex', gap: '4px' }}>
                    <input
                      type="text"
                      placeholder="New playlist..."
                      value={newPlaylistName}
                      onChange={(e) => setNewPlaylistName(e.target.value)}
                      style={{
                        flex: 1,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--border-glass)',
                        borderRadius: '6px',
                        color: 'white',
                        fontSize: '10px',
                        padding: '4px 6px',
                        outline: 'none',
                        minWidth: 0
                      }}
                    />
                    <button
                      onClick={() => {
                        if (newPlaylistName.trim()) {
                          createPlaylist(newPlaylistName.trim());
                          addToPlaylist(newPlaylistName.trim(), track.title);
                          setNewPlaylistName("");
                        }
                      }}
                      style={{
                        background: 'var(--accent-cyan)',
                        border: 'none',
                        color: '#060B19',
                        borderRadius: '6px',
                        padding: '4px 8px',
                        fontSize: '10px',
                        fontWeight: 700,
                        cursor: 'pointer',
                        flexShrink: 0
                      }}
                    >
                      Create
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Fullscreen Zen Focus State Overlay */}
      {isZenMode && (
        <div 
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            background: "radial-gradient(circle at center, rgba(8, 12, 24, 0.98) 0%, rgba(4, 2, 16, 1) 100%)",
            backdropFilter: "blur(30px)",
            zIndex: 99999,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "40px 24px",
            color: "white",
            animation: `${styles.fadeIn} 0.6s cubic-bezier(0.4, 0, 0.2, 1)`
          }}
        >
          {/* Glowing Neon Fluid Waves Canvas (Fluid visualizer that reacts to music) */}
          <canvas 
            ref={canvasRef}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              zIndex: 1,
              pointerEvents: "none"
            }}
          />

          {/* Animated floating focus particles */}
          <div style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "hidden", pointerEvents: "none", opacity: 0.2, zIndex: 2 }}>
            <div style={{ position: "absolute", top: "15%", left: "20%", width: "4px", height: "4px", borderRadius: "50%", background: "#00f0ff", filter: "blur(1px)", animation: backgroundAnim ? `${styles.floatParticle} 12s infinite alternate` : "none" }}></div>
            <div style={{ position: "absolute", top: "45%", left: "80%", width: "6px", height: "6px", borderRadius: "50%", background: "#bd00ff", filter: "blur(2px)", animation: backgroundAnim ? `${styles.floatParticle} 16s infinite alternate-reverse` : "none" }}></div>
            <div style={{ position: "absolute", top: "75%", left: "15%", width: "5px", height: "5px", borderRadius: "50%", background: "#ff0080", filter: "blur(1.5px)", animation: backgroundAnim ? `${styles.floatParticle} 14s infinite alternate` : "none" }}></div>
            <div style={{ position: "absolute", top: "88%", left: "60%", width: "8px", height: "8px", borderRadius: "50%", background: "#00f0ff", filter: "blur(3px)", animation: backgroundAnim ? `${styles.floatParticle} 20s infinite alternate-reverse` : "none" }}></div>
          </div>

          {/* Top Bar: Focus State Badge & Close Zen button */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%", maxWidth: "800px", zIndex: 10 }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ display: "inline-block", width: "8px", height: "8px", borderRadius: "50%", background: "var(--accent-cyan)", boxShadow: neonGlow ? "0 0 8px var(--accent-cyan)" : "none", animation: backgroundAnim ? `${styles.pulseGlow} 2s infinite` : "none" }}></span>
              <span style={{ fontSize: "12px", fontWeight: 700, color: "var(--accent-cyan)", letterSpacing: "2px" }}>ZEN FOCUS STATE</span>
            </div>
            <button 
              className="btn glass-panel"
              style={{
                padding: "8px 22px",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                color: "var(--text-secondary)",
                fontSize: "13px",
                fontWeight: 600,
                cursor: "pointer",
                background: "rgba(255, 255, 255, 0.03)",
                transition: "all 0.3s ease"
              }}
              onClick={() => setIsZenMode(false)}
              onMouseEnter={(e) => {
                e.currentTarget.style.borderColor = "var(--accent-cyan)";
                e.currentTarget.style.color = "white";
                e.currentTarget.style.background = "rgba(0, 240, 255, 0.1)";
                e.currentTarget.style.boxShadow = neonGlow ? "0 0 15px rgba(0, 240, 255, 0.25)" : "none";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.15)";
                e.currentTarget.style.color = "var(--text-secondary)";
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.03)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              Exit Zen
            </button>
          </div>

          {/* Center Bar: Glowing, Breathing Holographic Focus Orb & Vinyl disc cover */}
          <div style={{ position: "relative", width: "320px", height: "320px", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div 
              ref={orbRef}
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "200px",
                height: "200px",
                borderRadius: "50%",
                background: "radial-gradient(circle at 30% 30%, rgba(0, 240, 255, 0.25) 0%, rgba(189, 0, 255, 0.08) 50%, rgba(4, 2, 16, 0.7) 100%)",
                border: "1.5px solid rgba(0, 240, 255, 0.35)",
                backdropFilter: "blur(10px)",
                boxShadow: "0 0 40px rgba(0, 240, 255, 0.2), inset 0 0 20px rgba(0, 240, 255, 0.15)",
                transition: "transform 0.05s ease, box-shadow 0.05s ease",
                pointerEvents: "none"
              }}
            ></div>
            <img 
              src={currentTrack.cover} 
              alt="Track Cover" 
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                objectFit: "cover",
                border: "4px solid rgba(4, 2, 16, 0.9)",
                boxShadow: "0 12px 36px rgba(0,0,0,0.6)",
                pointerEvents: "none",
                animation: isPlaying && backgroundAnim ? `${styles.spinDisc} 22s linear infinite` : "none"
              }}
            />
          </div>

          {/* Bottom Bar: Track Metadata, Playback Bar, Minimal Controls */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", maxWidth: "600px", gap: "24px", zIndex: 10 }}>
            {/* Metadata (Show Song Name and Artist) */}
            <div style={{ textAlign: "center" }}>
              <h2 style={{ fontSize: "32px", fontWeight: 800, color: "white", marginBottom: "6px", textShadow: "0 0 15px rgba(255, 255, 255, 0.2)" }}>{currentTrack.title}</h2>
              <p style={{ fontSize: "16px", color: "var(--text-secondary)", fontWeight: 500, letterSpacing: "1px" }}>{currentTrack.artist} • {currentTrack.album}</p>
            </div>

            {/* Focus Slider Progress (Playback Bar) */}
            <div className={styles.progressBar} style={{ width: "100%", margin: 0 }}>
              <div className={styles.timeInfo}>
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
              <div 
                className={styles.progressTrack}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const percent = clickX / rect.width;
                  seekTo(percent * duration);
                }}
                style={{ cursor: "pointer" }}
              >
                <div 
                  className={styles.progressFill} 
                  style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                ></div>
              </div>
            </div>

            {/* Minimal focus action triggers */}
            <div className={styles.controls} style={{ gap: "28px", alignItems: "center" }}>
              <button className="btn" onClick={handlePrev} style={{ color: "rgba(255,255,255,0.55)" }}><SkipBack size={26} /></button>
              <button 
                className={styles.mainPlayBtn} 
                onClick={togglePlay}
                style={{ 
                  width: "58px", 
                  height: "58px", 
                  background: "var(--accent-cyan)", 
                  color: "black",
                  boxShadow: "0 0 20px rgba(0, 240, 255, 0.45)"
                }}
              >
                {isPlaying ? (
                  <Pause size={24} fill="currentColor" stroke="currentColor" />
                ) : (
                  <Play size={24} fill="currentColor" stroke="currentColor" style={{ marginLeft: "3px" }} />
                )}
              </button>
              <button className="btn" onClick={handleNext} style={{ color: "rgba(255,255,255,0.55)" }}><SkipForward size={26} /></button>
            </div>
          </div>
        </div>
      )}
    </aside>
  );
}
