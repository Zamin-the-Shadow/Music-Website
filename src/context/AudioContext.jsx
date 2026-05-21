"use client";

import { createContext, useContext, useState, useRef, useEffect } from "react";

const AudioContext = createContext(null);

export const playlist = [
  {
    title: "Amplifier",
    artist: "Imran Khan",
    album: "Unforgettable",
    cover: "/cover1.png",
    src: "/music/Amplifier - Imran Khan.mp3"
  },
  {
    title: "Beqadra",
    artist: "Various",
    album: "Beqadra",
    cover: "/cover2.png",
    src: "/music/Beqadra (PenduJatt.Com.Se).mp3"
  },
  {
    title: "Bol Do Na Zara",
    artist: "Armaan Malik",
    album: "Azhar OST",
    cover: "/cover1.png",
    src: "/music/Bol Do Na Zara.mp3"
  },
  {
    title: "Brown Munde",
    artist: "AP Dhillon",
    album: "Brown Munde",
    cover: "/cover2.png",
    src: "/music/Brown Munde Ap Dhillon 128 Kbps.mp3"
  },
  {
    title: "Brown Rang",
    artist: "Yo Yo Honey Singh",
    album: "International Villager",
    cover: "/cover1.png",
    src: "/music/Brown Rang - Yo Yo Honey Singh.mp3"
  },
  {
    title: "Buhe Bariyan (Slowed)",
    artist: "Darshan Raval",
    album: "Slowed & Reverb",
    cover: "/cover2.png",
    src: "/music/Buhe Bariyan Slowed and Reverb (Darshan Raval)  Punjabi Hindi Song  Reverb by Zaland - 𝚁𝚎𝚟𝚎𝚛𝚋 𝚋𝚢 𝚉𝚊𝚕𝚊𝚗𝚍.mp3"
  },
  {
    title: "CTY",
    artist: "Unknown",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/CTY.mp3"
  },
  {
    title: "Calaboose",
    artist: "Sidhu Moose Wala",
    album: "Moosetape",
    cover: "/cover2.png",
    src: "/music/Calaboose Moosetape 128 Kbps.mp3"
  },
  {
    title: "Hawa Banke",
    artist: "Darshan Raval",
    album: "Hawa Banke",
    cover: "/cover1.png",
    src: "/music/Darshan Raval - Hawa Banke  Official Music Video  Nirmaan  Naushad Khan - Indie Music Label.mp3"
  },
  {
    title: "Deewane",
    artist: "Navaan Sandhu",
    album: "Singles 2025",
    cover: "/cover2.png",
    src: "/music/Deewane (Official Video ) Navaan Sandhu Ft Bir  Daaku  New Punjabi Songs 2025 - Navaan Sandhu.mp3"
  },
  {
    title: "Devil",
    artist: "Sidhu Moose Wala",
    album: "Moosetape",
    cover: "/cover1.png",
    src: "/music/Devil - Sidhu Moose Wala.mp3"
  },
  {
    title: "Dheere Dheere",
    artist: "Various",
    album: "Dheere Dheere",
    cover: "/cover2.png",
    src: "/music/Dheeray Dheeray Say.mp3"
  },
  {
    title: "Dhun Saiyaara",
    artist: "Various",
    album: "Saiyaara OST",
    cover: "/cover1.png",
    src: "/music/Dhun Saiyaara 128 Kbps.mp3"
  },
  {
    title: "Dhundla",
    artist: "Various",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Dhundla.mp3"
  },
  {
    title: "Dilawara",
    artist: "Various",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/Dilawara.mp3"
  },
  {
    title: "Excuses",
    artist: "AP Dhillon",
    album: "Excuses",
    cover: "/cover2.png",
    src: "/music/Excuses (Official Video)  AP Dhillon  Gurinder Gill  Intense - Intense.mp3"
  },
  {
    title: "Hum Deewane",
    artist: "Vibe Chapters",
    album: "Feel The Love",
    cover: "/cover1.png",
    src: "/music/HUM DEEWANE  FEEL THE LOVE  OFFICIAL VISUALIZER • VIBE CHAPTERS - Vibe chapters.mp3"
  },
  {
    title: "Hamnawa",
    artist: "Various",
    album: "Hamnawa",
    cover: "/cover2.png",
    src: "/music/Hamnawa 1.mp3"
  },
  {
    title: "Heeriye",
    artist: "Various",
    album: "Heeriye",
    cover: "/cover1.png",
    src: "/music/Heeriye Heeriye.mp3"
  },
  {
    title: "Humnava Mere",
    artist: "Jubin Nautiyal",
    album: "Humnava Mere",
    cover: "/cover2.png",
    src: "/music/Humnava Mere Jubin Nautiyal 128 Kbps.mp3"
  },
  {
    title: "Humrahi OST",
    artist: "Danish Taimoor",
    album: "Humrahi",
    cover: "/cover1.png",
    src: "/music/Humrahi  Full OST  ENG SUB  Official Teaser  Ft. Danish Taimoor, Hiba Bukhari  Har Pal Geo - Humrahi.mp3"
  },
  {
    title: "Kangna Tera Ni",
    artist: "Various",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Kangana tayra ni.mp3"
  },
  {
    title: "MARHAMI",
    artist: "Vibe Chapters",
    album: "MARHAMI",
    cover: "/cover1.png",
    src: "/music/MARHAMI - Vibe Chapters.mp3"
  },
  {
    title: "MARHAMI 2.0",
    artist: "Vibe Chapters",
    album: "MARHAMI 2.0",
    cover: "/cover2.png",
    src: "/music/MARHAMI 2.0   The Song You Loved… Now Deeper  Official Audio • Vibe Chapters - Vibe chapters.mp3"
  },
  {
    title: "Main Tera Hoya",
    artist: "Various",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/Main Tera Hoya Sambhal Le Tu Menu Menu [128 Kbps]-(SongsPk.com.se).mp3"
  },
  {
    title: "Majboor",
    artist: "Sheheryar Rehan",
    album: "Majboor",
    cover: "/cover2.png",
    src: "/music/Majboor  Sheheryar Rehan x Zoha Waseem  Music Video 2025  Aap ka he kehna banta - Sheheryar Rehan.mp3"
  },
  {
    title: "Mera Pyar Tera Pyar",
    artist: "Jalebi",
    album: "Jalebi OST",
    cover: "/cover1.png",
    src: "/music/Mera Pyar Tera Pyar - Jalebi (pagalall.com).mp3"
  },
  {
    title: "Meri Aashiqui",
    artist: "Various",
    album: "Meri Aashiqui",
    cover: "/cover2.png",
    src: "/music/Meri Aashiqui.mp3"
  },
  {
    title: "Millionaire",
    artist: "Glory",
    album: "Millionaire",
    cover: "/cover1.png",
    src: "/music/Millionaire Glory 128 Kbps.mp3"
  },
  {
    title: "Mukhda Dikha Do",
    artist: "Abeer Arora",
    album: "Mukhda Dikha Do",
    cover: "/cover2.png",
    src: "/music/Mukhda Dikha Do - ABEER ARORA (Official Video)  Hardbazy  Latest Punjabi Songs 2023 - ABEER ARORA.mp3"
  },
  {
    title: "Naif Gims",
    artist: "Naif Gims",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/Naif Gims.mp3"
  },
  {
    title: "Panchi Wang",
    artist: "Various",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Panchi Wang mai.mp3"
  },
  {
    title: "Pyaar Kyun Banaya",
    artist: "Various",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/Pyaar Kyun Banaya.mp3"
  },
  {
    title: "Rata Kaliyan",
    artist: "Various",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Rata Kaliyan.mp3"
  },
  {
    title: "Sky's Limit",
    artist: "Roman Reigns",
    album: "WWE Themes",
    cover: "/cover1.png",
    src: "/music/Roman Reigns - Sky's Limit (Entrance Theme) - WwE FuNnY.mp3"
  },
  {
    title: "Satisfya",
    artist: "Imran Khan",
    album: "Satisfya",
    cover: "/cover2.png",
    src: "/music/Satisfya - Imran Khan 128 Kbps.mp3"
  },
  {
    title: "ACE",
    artist: "Shubh",
    album: "ACE",
    cover: "/cover1.png",
    src: "/music/Shubh - ACE (Official Music Video) - SHUBH.mp3"
  },
  {
    title: "OG",
    artist: "Shubh",
    album: "OG",
    cover: "/cover2.png",
    src: "/music/Shubh - OG (Official Music Video) - SHUBH.mp3"
  },
  {
    title: "Together",
    artist: "Shubh",
    album: "Together",
    cover: "/cover1.png",
    src: "/music/Shubh - Together Official Music Video.mp3"
  },
  {
    title: "Sunn Raha Hai",
    artist: "Ankit Tiwari",
    album: "Aashiqui 2",
    cover: "/cover2.png",
    src: "/music/Sunn Raha Hai (Male).mp3"
  },
  {
    title: "Supreme",
    artist: "Shubh",
    album: "Supreme",
    cover: "/cover1.png",
    src: "/music/Supreme - Shubh.mp3"
  },
  {
    title: "TU",
    artist: "Various",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/TU.mp3"
  },
  {
    title: "Tere Nal Pyar Way",
    artist: "Various",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/Tayray Nal Pyar way.mp3"
  },
  {
    title: "Title Track Saiyaara",
    artist: "Various",
    album: "Saiyaara OST",
    cover: "/cover2.png",
    src: "/music/Title Track Saiyaara 128 Kbps.mp3"
  },
  {
    title: "Tu Hi Haqeeqat",
    artist: "Various",
    album: "Tum Mile OST",
    cover: "/cover1.png",
    src: "/music/Tu Hi Haqeeqat Tum Mile Original Motion Picturetrack 128 Kbps.mp3"
  },
  {
    title: "Tu Hi Tu",
    artist: "Afsana Sarai",
    album: "Tu Hi Tu",
    cover: "/cover2.png",
    src: "/music/Tu Hi Tu  Afsana Sarai x ProdbySherry  Official Music Video - prodbysherry.mp3"
  },
  {
    title: "Tum Hi Ho",
    artist: "Arijit Singh",
    album: "Aashiqui 2",
    cover: "/cover1.png",
    src: "/music/Tum Hi Ho.mp3"
  },
  {
    title: "Wanna Make You My Girlfriend",
    artist: "Various",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Wanna make you my girlfriend.mp3"
  },
  {
    title: "Wavy",
    artist: "Karan Aujla",
    album: "Wavy",
    cover: "/cover1.png",
    src: "/music/Wavy - Karan Aujla.mp3"
  },
  {
    title: "AUD Voice Note",
    artist: "Unknown",
    album: "Voice Notes",
    cover: "/cover2.png",
    src: "/music/AUD-20260123-WA0003.mp3"
  },
  {
    title: "12 Saal",
    artist: "Bilal Saeed",
    album: "Twelve",
    cover: "/cover1.png",
    src: "/music/12 Saal- Bilal Saeed.mpeg"
  },
  {
    title: "Ace",
    artist: "Shubh",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Ace-Shubh.mpeg"
  },
  {
    title: "After Hours",
    artist: "Shubh",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/AfterHours-Shubh.mpeg"
  },
  {
    title: "Broken",
    artist: "Shubh",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Broken-Shubh.mpeg"
  },
  {
    title: "FEIN",
    artist: "Travis Scott",
    album: "Utopia",
    cover: "/cover1.png",
    src: "/music/Fein Fein-Travis Scott.mpeg"
  },
  {
    title: "Frdm",
    artist: "Numei ea",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Frdm-Numei ea.mpeg"
  },
  {
    title: "NAIF",
    artist: "Gims",
    album: "Singles",
    cover: "/cover1.png",
    src: "/music/NAIF-Gims.mpeg"
  },
  {
    title: "Dealer",
    artist: "Diljit Dosanjh",
    album: "Singles",
    cover: "/cover2.png",
    src: "/music/Dealer - Diljit Dosanjh  Lyrics - ta editor.mp3"
  },
  {
    title: "My Time is Now",
    artist: "John Cena",
    album: "WWE Themes",
    cover: "/cover1.png",
    src: "/music/My Time is Now-John Cena.mpeg"
  }
];

export function AudioProvider({ children }) {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isShuffle, setIsShuffle] = useState(false);
  const [isRepeat, setIsRepeat] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);

  const audioRef = useRef(null);
  // Web Audio API refs — persisted across track changes
  const webAudioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const sourceRef = useRef(null);

  const currentTrack = playlist[currentTrackIndex];

  const isShuffleRef = useRef(isShuffle);
  const isRepeatRef = useRef(isRepeat);

  useEffect(() => {
    isShuffleRef.current = isShuffle;
  }, [isShuffle]);

  useEffect(() => {
    isRepeatRef.current = isRepeat;
  }, [isRepeat]);

  // Initialize the audio element and Web Audio API node tree once client-side
  useEffect(() => {
    if (typeof window !== "undefined") {
      const audio = new Audio();
      audio.crossOrigin = "anonymous";
      audioRef.current = audio;

      const WebAudioCtx = window.AudioContext || window.webkitAudioContext;
      if (WebAudioCtx) {
        webAudioCtxRef.current = new WebAudioCtx();
        analyserRef.current = webAudioCtxRef.current.createAnalyser();
        analyserRef.current.fftSize = 64; // 32 usable frequency bins
        analyserRef.current.smoothingTimeConstant = 0.75;
        analyserRef.current.connect(webAudioCtxRef.current.destination);

        try {
          sourceRef.current = webAudioCtxRef.current.createMediaElementSource(audio);
          sourceRef.current.connect(analyserRef.current);
        } catch (e) {
          console.warn("Failed to create Web Audio source:", e);
        }
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Sync current track index changes into the single persistent audio element
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const wasPlaying = isPlaying;

    // Change track src on the persistent element
    audio.src = currentTrack.src;
    audio.load();

    const handleTimeUpdate = () => setCurrentTime(audio.currentTime);
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => {
      if (isRepeatRef.current) {
        audio.currentTime = 0;
        audio.play().catch((e) => console.log("Play failed: ", e));
      } else {
        if (isShuffleRef.current) {
          const randomIndex = Math.floor(Math.random() * playlist.length);
          setCurrentTrackIndex(randomIndex);
        } else {
          setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
        }
        setIsPlaying(true);
      }
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("ended", handleEnded);

    if (wasPlaying) {
      if (webAudioCtxRef.current?.state === "suspended") {
        webAudioCtxRef.current.resume();
      }
      audio.play().catch((e) => console.log("Play failed: ", e));
    }

    return () => {
      audio.pause();
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [currentTrackIndex]);

  // Sync play/pause commands
  useEffect(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      // Resume suspended Web Audio context on user interaction
      if (webAudioCtxRef.current?.state === "suspended") {
        webAudioCtxRef.current.resume();
      }
      audioRef.current.play().catch((e) => console.log("Play failed: ", e));
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const togglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  const handleNext = () => {
    if (isShuffle) {
      const randomIndex = Math.floor(Math.random() * playlist.length);
      setCurrentTrackIndex(randomIndex);
    } else {
      setCurrentTrackIndex((prev) => (prev + 1) % playlist.length);
    }
    setIsPlaying(true);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + playlist.length) % playlist.length);
    setIsPlaying(true);
  };

  const seekTo = (seconds) => {
    if (!audioRef.current) return;
    audioRef.current.currentTime = seconds;
    setCurrentTime(seconds);
  };

  const playTrack = (trackTitle) => {
    let title = trackTitle.toLowerCase();
    
    // Smooth fallback library mapping
    if (title.includes("synthwave") || title.includes("classics")) title = "midnight city";
    else if (title.includes("cyberpunk") || title.includes("laserbeam")) title = "laserbeam";
    else if (title.includes("deep focus") || title.includes("resonance")) title = "resonance";
    else if (title.includes("late night") || title.includes("nightcall")) title = "nightcall";
    else if (title.includes("grace") || title.includes("acoustic")) title = "amazing grace";
    else if (title.includes("la donna") || title.includes("opera") || title.includes("caruso")) title = "la donna è mobile";
    else if (title.includes("jingle") || title.includes("festive")) title = "jingle bells";
    else if (title.includes("star") || title.includes("banner") || title.includes("anthem")) title = "star spangled banner";
    else if (title.includes("axiom") || title.includes("frontier")) title = "laserbeam";
    else if (title.includes("random access") || title.includes("ram") || title.includes("daft")) title = "resonance";
    else if (title.includes("m83") || title.includes("hurry up")) title = "midnight city";
    else if (title.includes("kavinsky") || title.includes("outrun")) title = "nightcall";
    else if (title.includes("home") || title.includes("odyssey")) title = "resonance";

    const idx = playlist.findIndex(
      (t) => t.title.toLowerCase() === title ||
             t.title.toLowerCase().includes(title) ||
             title.includes(t.title.toLowerCase())
    );
    if (idx !== -1) {
      setCurrentTrackIndex(idx);
      setIsPlaying(true);
    }
  };

  return (
    <AudioContext.Provider value={{
      currentTrack,
      isPlaying,
      currentTime,
      duration,
      isShuffle,
      isRepeat,
      isZenMode,
      setIsShuffle,
      setIsRepeat,
      setIsZenMode,
      togglePlay,
      handleNext,
      handlePrev,
      seekTo,
      playTrack,
      playlist,
      analyserRef
    }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContext);
}
