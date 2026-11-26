import { useState, useEffect, useRef } from "react";
import "./App.css";
import dejaVuSong from "./assets/TXT 'Deja Vu' .mp3";
import stormIsSong from "./assets/TXT 'Storm is...'.mp3";
import loserLoverSong from "./assets/TXT LOSER=L♡VER .mp3";

const FALLING_STARS = [
  { id: 0, left: "4%", delay: "0s", duration: "2.1s", size: "22px", symbol: "✦", color: "#f0d878", drift: "30px" },
  { id: 1, left: "9%", delay: "0.25s", duration: "2.4s", size: "16px", symbol: "★", color: "#c8a86e", drift: "-20px" },
  { id: 2, left: "14%", delay: "0.1s", duration: "1.9s", size: "26px", symbol: "✦", color: "#fff8e7", drift: "40px" },
  { id: 3, left: "19%", delay: "0.5s", duration: "2.2s", size: "18px", symbol: "★", color: "#87ceeb", drift: "-35px" },
  { id: 4, left: "24%", delay: "0.15s", duration: "2.5s", size: "24px", symbol: "✦", color: "#f0d878", drift: "25px" },
  { id: 5, left: "29%", delay: "0.4s", duration: "2.0s", size: "20px", symbol: "★", color: "#e8dcc4", drift: "-15px" },
  { id: 6, left: "34%", delay: "0.05s", duration: "2.3s", size: "28px", symbol: "✦", color: "#f0c040", drift: "35px" },
  { id: 7, left: "39%", delay: "0.6s", duration: "2.1s", size: "16px", symbol: "★", color: "#87ceeb", drift: "-25px" },
  { id: 8, left: "44%", delay: "0.2s", duration: "1.8s", size: "22px", symbol: "✦", color: "#fff8e7", drift: "20px" },
  { id: 9, left: "49%", delay: "0.45s", duration: "2.4s", size: "25px", symbol: "★", color: "#f0d878", drift: "-30px" },
  { id: 10, left: "54%", delay: "0.12s", duration: "2.2s", size: "18px", symbol: "✦", color: "#c8a86e", drift: "40px" },
  { id: 11, left: "59%", delay: "0.55s", duration: "2.0s", size: "26px", symbol: "★", color: "#f0c040", drift: "-20px" },
  { id: 12, left: "64%", delay: "0.08s", duration: "2.5s", size: "20px", symbol: "✦", color: "#87ceeb", drift: "30px" },
  { id: 13, left: "69%", delay: "0.35s", duration: "1.9s", size: "24px", symbol: "★", color: "#fff8e7", drift: "-35px" },
  { id: 14, left: "74%", delay: "0.18s", duration: "2.3s", size: "17px", symbol: "✦", color: "#f0d878", drift: "25px" },
  { id: 15, left: "79%", delay: "0.65s", duration: "2.1s", size: "28px", symbol: "★", color: "#c8a86e", drift: "-15px" },
  { id: 16, left: "84%", delay: "0.28s", duration: "2.2s", size: "21px", symbol: "✦", color: "#f0c040", drift: "35px" },
  { id: 17, left: "89%", delay: "0.04s", duration: "2.4s", size: "19px", symbol: "★", color: "#87ceeb", drift: "-25px" },
  { id: 18, left: "94%", delay: "0.48s", duration: "2.0s", size: "25px", symbol: "✦", color: "#fff8e7", drift: "20px" },
  { id: 19, left: "12%", delay: "0.75s", duration: "2.1s", size: "22px", symbol: "★", color: "#f0d878", drift: "-20px" },
  { id: 20, left: "27%", delay: "0.8s", duration: "2.0s", size: "18px", symbol: "✦", color: "#fff8e7", drift: "30px" },
  { id: 21, left: "42%", delay: "0.7s", duration: "2.2s", size: "24px", symbol: "★", color: "#c8a86e", drift: "-25px" },
  { id: 22, left: "57%", delay: "0.85s", duration: "1.9s", size: "20px", symbol: "✦", color: "#87ceeb", drift: "25px" },
  { id: 23, left: "72%", delay: "0.72s", duration: "2.1s", size: "26px", symbol: "★", color: "#f0c040", drift: "-30px" },
  { id: 24, left: "86%", delay: "0.78s", duration: "2.0s", size: "21px", symbol: "✦", color: "#f0d878", drift: "20px" }
];

const CONFETTI_PIECES = [
  { id: 0, left: "3%", delay: "0s", duration: "2.2s", color: "#ffc0cb", drift: "25px", size: "10px" },
  { id: 1, left: "8%", delay: "0.2s", duration: "2.5s", color: "#f0d878", drift: "-20px", size: "8px" },
  { id: 2, left: "13%", delay: "0.1s", duration: "2.0s", color: "#87ceeb", drift: "30px", size: "11px" },
  { id: 3, left: "18%", delay: "0.45s", duration: "2.3s", color: "#c8e6c9", drift: "-25px", size: "9px" },
  { id: 4, left: "23%", delay: "0.15s", duration: "2.4s", color: "#f0c040", drift: "20px", size: "10px" },
  { id: 5, left: "28%", delay: "0.35s", duration: "2.1s", color: "#ffc0cb", drift: "-15px", size: "12px" },
  { id: 6, left: "33%", delay: "0.05s", duration: "2.6s", color: "#e8dcc4", drift: "35px", size: "9px" },
  { id: 7, left: "38%", delay: "0.5s", duration: "2.2s", color: "#87ceeb", drift: "-30px", size: "10px" },
  { id: 8, left: "43%", delay: "0.18s", duration: "1.9s", color: "#f0d878", drift: "22px", size: "11px" },
  { id: 9, left: "48%", delay: "0.4s", duration: "2.4s", color: "#c8e6c9", drift: "-28px", size: "8px" },
  { id: 10, left: "53%", delay: "0.08s", duration: "2.2s", color: "#ffc0cb", drift: "28px", size: "10px" },
  { id: 11, left: "58%", delay: "0.55s", duration: "2.1s", color: "#f0c040", drift: "-18px", size: "12px" },
  { id: 12, left: "63%", delay: "0.12s", duration: "2.5s", color: "#87ceeb", drift: "24px", size: "9px" },
  { id: 13, left: "68%", delay: "0.38s", duration: "2.0s", color: "#e8dcc4", drift: "-32px", size: "11px" },
  { id: 14, left: "73%", delay: "0.22s", duration: "2.3s", color: "#c8e6c9", drift: "20px", size: "10px" },
  { id: 15, left: "78%", delay: "0.6s", duration: "2.2s", color: "#ffc0cb", drift: "-22px", size: "9px" },
  { id: 16, left: "83%", delay: "0.28s", duration: "2.4s", color: "#f0d878", drift: "30px", size: "11px" },
  { id: 17, left: "88%", delay: "0.04s", duration: "2.1s", color: "#87ceeb", drift: "-25px", size: "10px" },
  { id: 18, left: "93%", delay: "0.42s", duration: "2.3s", color: "#f0c040", drift: "18px", size: "8px" },
  { id: 19, left: "97%", delay: "0.3s", duration: "2.0s", color: "#ffc0cb", drift: "-20px", size: "11px" },
  { id: 20, left: "11%", delay: "0.7s", duration: "2.1s", color: "#f0d878", drift: "22px", size: "10px" },
  { id: 21, left: "26%", delay: "0.75s", duration: "2.0s", color: "#87ceeb", drift: "-24px", size: "9px" },
  { id: 22, left: "41%", delay: "0.65s", duration: "2.2s", color: "#ffc0cb", drift: "26px", size: "11px" },
  { id: 23, left: "56%", delay: "0.8s", duration: "1.9s", color: "#c8e6c9", drift: "-20px", size: "10px" },
  { id: 24, left: "71%", delay: "0.68s", duration: "2.1s", color: "#f0c040", drift: "24px", size: "9px" },
  { id: 25, left: "85%", delay: "0.74s", duration: "2.0s", color: "#e8dcc4", drift: "-22px", size: "11px" }
];

const CHAPTER_STARS = [
  { top: "12%", left: "13%" },
  { top: "16%", left: "48%" },
  { top: "14%", left: "82%" },
  { top: "68%", left: "15%" },
  { top: "64%", left: "80%" }
];

const POLAROID_THEMES = ["starlight", "bluehour", "magicisland", "lovesong", "dejavu"];
const POLAROID_TILTS = ["-3deg", "2.4deg", "-1.8deg", "2.8deg", "-2.2deg"];
const TAPE_COLORS = ["rgba(232, 220, 196, 0.78)", "rgba(212, 196, 154, 0.78)", "rgba(135, 206, 235, 0.65)", "rgba(255, 192, 203, 0.7)"];

const PolaroidArt = ({ theme }) => {
  switch (theme) {
    case "bluehour":
      return (
        <svg viewBox="0 0 180 120" className="polaroid-svg" aria-hidden="true">
          <defs>
            <linearGradient id="bhSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1b2347" />
              <stop offset="55%" stopColor="#5c4d7d" />
              <stop offset="100%" stopColor="#e8a87c" />
            </linearGradient>
          </defs>
          <rect width="180" height="120" fill="url(#bhSky)" />
          <circle cx="90" cy="72" r="24" fill="#f0d878" opacity="0.88" />
          <path d="M0 88 Q45 78 90 88 T180 86 L180 120 L0 120 Z" fill="#1a1a2e" />
          <text x="16" y="24" fill="#fff8e7" fontSize="10" fontFamily="monospace">5:53 PM ✦</text>
          <text x="142" y="30" fill="#f0d878" fontSize="12">★</text>
          <text x="34" y="52" fill="#87ceeb" fontSize="11">✈</text>
          <text x="130" y="56" fill="#fff8e7" fontSize="9">✦</text>
        </svg>
      );
    case "magicisland":
      return (
        <svg viewBox="0 0 180 120" className="polaroid-svg" aria-hidden="true">
          <rect width="180" height="120" fill="#141829" />
          <circle cx="136" cy="28" r="14" fill="#f0d878" />
          <circle cx="142" cy="25" r="12" fill="#141829" />
          <path d="M22 92 Q90 66 158 92 Z" fill="#2c3554" />
          <rect x="0" y="92" width="180" height="28" fill="#0e1220" />
          <line x1="20" y1="102" x2="160" y2="102" stroke="#87ceeb" strokeWidth="1" opacity="0.5" />
          <text x="20" y="30" fill="#c8a86e" fontSize="12">✦</text>
          <text x="64" y="22" fill="#fff8e7" fontSize="9">✦</text>
          <text x="82" y="48" fill="#87ceeb" fontSize="15">✈</text>
          <text x="72" y="84" fill="#f0d878" fontSize="10" fontFamily="monospace">MAGIC ISLAND</text>
        </svg>
      );
    case "lovesong":
      return (
        <svg viewBox="0 0 180 120" className="polaroid-svg" aria-hidden="true">
          <rect width="180" height="120" fill="#221e2b" />
          <rect x="14" y="14" width="152" height="92" rx="4" fill="#1a1a2e" stroke="#c8a86e" strokeWidth="1.5" />
          <text x="90" y="52" textAnchor="middle" fill="#ffc0cb" fontSize="22">♡</text>
          <text x="90" y="76" textAnchor="middle" fill="#e8dcc4" fontSize="11" fontFamily="monospace">0X1 = LOVESONG</text>
          <text x="26" y="34" fill="#f0d878" fontSize="11">✦</text>
          <text x="144" y="34" fill="#87ceeb" fontSize="11">★</text>
          <text x="32" y="94" fill="#c8a86e" fontSize="10">✈</text>
          <text x="140" y="94" fill="#ffc0cb" fontSize="10">✦</text>
        </svg>
      );
    case "dejavu":
      return (
        <svg viewBox="0 0 180 120" className="polaroid-svg" aria-hidden="true">
          <rect width="180" height="120" fill="#1c1926" />
          <polygon points="74,26 106,26 90,56" fill="none" stroke="#f0d878" strokeWidth="1.8" />
          <polygon points="74,88 106,88 90,58" fill="none" stroke="#f0d878" strokeWidth="1.8" />
          <polygon points="82,84 98,84 90,72" fill="#c8a86e" opacity="0.85" />
          <text x="24" y="36" fill="#fff8e7" fontSize="10">✦</text>
          <text x="144" y="42" fill="#87ceeb" fontSize="12">✦</text>
          <text x="32" y="84" fill="#c8a86e" fontSize="11">☾</text>
          <text x="136" y="86" fill="#f0d878" fontSize="11">★</text>
          <text x="90" y="108" textAnchor="middle" fill="#e8dcc4" fontSize="9" fontFamily="monospace">SEE YOU AT THE TOP</text>
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 180 120" className="polaroid-svg" aria-hidden="true">
          <rect width="180" height="120" fill="#1a1a2e" />
          <circle cx="44" cy="34" r="3" fill="#f0d878" />
          <circle cx="132" cy="40" r="2.5" fill="#87ceeb" />
          <line x1="44" y1="34" x2="92" y2="62" stroke="#c8a86e" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="92" y1="62" x2="132" y2="40" stroke="#87ceeb" strokeWidth="1" strokeDasharray="3 3" />
          <text x="84" y="68" fill="#f0d878" fontSize="18">✦</text>
          <text x="30" y="86" fill="#e8dcc4" fontSize="14">✈</text>
          <text x="130" y="88" fill="#ffc0cb" fontSize="11">♡</text>
          <text x="90" y="106" textAnchor="middle" fill="#c8b88a" fontSize="9" fontFamily="monospace">TOMORROW X TOGETHER</text>
        </svg>
      );
  }
};

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [litCandles, setLitCandles] = useState([false, false, false, false, false]);
  const [litChapterStars, setLitChapterStars] = useState([false, false, false, false, false]);
  const [calcDisplay, setCalcDisplay] = useState("Hey Otilia,");
  const [showFallingStars, setShowFallingStars] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const audioRef = useRef(null);
  const starsTimeoutRef = useRef(null);
  const confettiTimeoutRef = useRef(null);
  const [wishes, setWishes] = useState([
    {
      name: "Maria",
      text: "Să râzi atât de tare încât să uiți de ce râdeai.",
      tag: "CH. 01 · STAR",
      theme: "starlight",
      tilt: "-2.8deg",
      tape: TAPE_COLORS[0]
    },
    {
      name: "Otilia & MOA",
      text: "5:53 PM — ora noastră albastră, cu cer roz și stele.",
      tag: "CH. 02 · BLUE HOUR",
      theme: "bluehour",
      tilt: "2.3deg",
      tape: TAPE_COLORS[2]
    },
    {
      name: "Secret Note",
      text: "0X1 = LOVESONG. Promisiunea de pe insula magică.",
      tag: "CH. 03 · 0X1",
      theme: "lovesong",
      tilt: "-1.6deg",
      tape: TAPE_COLORS[3]
    },
    {
      name: "Andrei",
      text: "Deja Vu: oriunde mergi, rămâi mereu steaua noastră.",
      tag: "CH. 04 · ETERNITY",
      theme: "magicisland",
      tilt: "2.6deg",
      tape: TAPE_COLORS[1]
    }
  ]);
  const [newWishText, setNewWishText] = useState("");
  const [newWishName, setNewWishName] = useState("");
  const [journalPage, setJournalPage] = useState(1);
  const [showArchive, setShowArchive] = useState(false);

  const playlist = [
    { title: "TXT - Deja Vu", src: dejaVuSong },
    { title: "TXT - Storm is...", src: stormIsSong },
    { title: "TXT - LOSER=L♡VER", src: loserLoverSong }
  ];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isPlaying) {
      audio.play().catch(() => setIsPlaying(false));
    } else {
      audio.pause();
    }
  }, [isPlaying, currentSongIndex]);

  useEffect(() => {
    return () => {
      if (starsTimeoutRef.current) {
        clearTimeout(starsTimeoutRef.current);
      }
      if (confettiTimeoutRef.current) {
        clearTimeout(confettiTimeoutRef.current);
      }
    };
  }, []);

  const triggerFallingStars = () => {
    setShowFallingStars(true);
    if (starsTimeoutRef.current) {
      clearTimeout(starsTimeoutRef.current);
    }
    starsTimeoutRef.current = setTimeout(() => {
      setShowFallingStars(false);
    }, 3000);
  };

  const triggerConfetti = () => {
    setShowConfetti(true);
    if (confettiTimeoutRef.current) {
      clearTimeout(confettiTimeoutRef.current);
    }
    confettiTimeoutRef.current = setTimeout(() => {
      setShowConfetti(false);
    }, 3000);
  };

  const handleCandleClick = (idx) => {
    setLitCandles((prev) => {
      const next = prev.map((lit, i) => (i === idx ? !lit : lit));
      if (next.every(Boolean) && !prev.every(Boolean)) {
        triggerConfetti();
      }
      return next;
    });
  };

  const handleChapterStarClick = (idx) => {
    setLitChapterStars((prev) => {
      const next = prev.map((lit, i) => (i === idx ? !lit : lit));
      if (next.every(Boolean) && !prev.every(Boolean)) {
        triggerFallingStars();
      }
      return next;
    });
  };

  const handleCalcPress = (char) => {
    const isInitialOrMessage =
      calcDisplay === "Hey Otilia," || calcDisplay === "0X1 = LOVESONG ♡";
    const nextDisplay = isInitialOrMessage ? char : calcDisplay + char;
    setCalcDisplay(nextDisplay);
    if (nextDisplay === "0X1") {
      triggerFallingStars();
    }
  };

  const [timeLeft, setTimeLeft] = useState({ days: 5, hours: 6, mins: 0, secs: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        if (prev.mins > 0) return { ...prev, secs: 59, mins: prev.mins - 1 };
        if (prev.hours > 0) return { ...prev, secs: 59, mins: 59, hours: prev.hours - 1 };
        if (prev.days > 0) return { ...prev, secs: 59, mins: 59, hours: 23, days: prev.days - 1 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddWish = (e) => {
    e.preventDefault();
    if (!newWishText.trim()) return;
    const nextIdx = wishes.length;
    setWishes([
      {
        name: newWishName.trim() || "Anonim",
        text: newWishText.trim(),
        tag: `NOTE #${String(nextIdx + 1).padStart(2, "0")} · MOA`,
        theme: POLAROID_THEMES[nextIdx % POLAROID_THEMES.length],
        tilt: POLAROID_TILTS[nextIdx % POLAROID_TILTS.length],
        tape: TAPE_COLORS[nextIdx % TAPE_COLORS.length]
      },
      ...wishes
    ]);
    setNewWishText("");
    setNewWishName("");
  };

  const journalPages = [
    "Să râzi atât de tare încât să uiți de ce râdeai.",
    "Să-ți iasă toate planurile — și cele mai frumoase să fie cele neplănuite.",
    "Azi. Și tot ce urmează."
  ];

  const memories = [
    { year: "03.1998", title: "Prima casetă cu desene animate", color: "#add8e6" },
    { year: "07.2009", title: "Vara cu bicicletele și înghețata topită", color: "#f0d878" },
    { year: "12.2014", title: "Revelionul cu artificii pe balcon", color: "#87ceeb" },
    { year: "05.2018", title: "Drumul fără hartă spre mare", color: "#f0d878" },
    { year: "09.2021", title: "Seara cu jocuri de societate până la 4", color: "#5dade2" },
    { year: "2026", title: "Azi. Și tot ce urmează.", color: "#f0c040" }
  ];

  return (
    <div className="retro-container">
      {/* === TITLE BAR === */}
      <div className="window-bar top-bar">
        <span>📁 la-multi-ani-Otilia.mo</span>
        <div className="window-buttons">
          <button title="Minimize">_</button>
          <button title="Maximize">□</button>
          <button title="Close">✕</button>
        </div>
      </div>

      {/* === NAVIGATION === */}
      <nav className="retro-menu">
        <a href="#home">Home</a>
        <a href="#playlist">Playlist</a>
        <a href="#wishes">Urare</a>
        <a href="#memories">Amintiri</a>
        <span className="float-right">MOA edition ★</span>
      </nav>

      <div className="main-grid">
        {/* === LEFT COLUMN === */}
        <div className="left-column">
          {/* Profile Box */}
          <div className="retro-window">
            <div className="window-bar">
              <span>📁 profile.jpg</span>
              <div className="window-buttons">
                <button>_</button>
                <button>□</button>
              </div>
            </div>
            <div className="window-content text-center">
              <div className="avatar-frame" style={{margin: "0 auto 8px", width: "140px", height: "140px", background: "#2c2c2c", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden"}}>
                <div style={{textAlign: "center", color: "#e8dcc4", fontFamily: "'VT323', monospace", fontSize: "10px", lineHeight: "1.3"}}>
                  TOMORROW<br/>X<br/>TOGETHER
                </div>
              </div>
              <div className="profile-name">Pentru Otilia ♡</div>
              <div className="profile-date" style={{fontStyle: "italic", marginTop: "4px"}}>O mică lume, numai a ta.</div>
            </div>
          </div>

          {/* Mixtape / Playlist */}
          <div className="retro-window" id="playlist">
            <div className="window-bar">
              <span>📁 mixtape.txt</span>
              <div className="window-buttons">
                <button>_</button>
                <button>□</button>
              </div>
            </div>
            <div className="window-content" style={{background: "#1a1a2e", color: "#e8dcc4"}}>
              <div className="player-title">♪ FOR OUR MOA ♪</div>
              <div className="song-playing-name">
                {playlist[currentSongIndex].title}
              </div>
              <audio
                ref={audioRef}
                src={playlist[currentSongIndex].src}
                onEnded={() => setCurrentSongIndex((prev) => (prev + 1) % playlist.length)}
              />
              <div className={`equalizer-bars ${isPlaying ? "" : "paused"}`}>
                <span></span><span></span><span></span><span></span><span></span>
                <span></span><span></span>
              </div>
              <div className="player-controls">
                <button
                  onClick={() => setCurrentSongIndex((prev) => (prev - 1 + playlist.length) % playlist.length)}
                  title="Anterior"
                >
                  ⏮
                </button>
                <button
                  onClick={() => setIsPlaying((prev) => !prev)}
                  title={isPlaying ? "Pauză" : "Redă"}
                >
                  {isPlaying ? "⏸" : "▶"}
                </button>
                <button
                  onClick={() => setCurrentSongIndex((prev) => (prev + 1) % playlist.length)}
                  title="Următor"
                >
                  ⏭
                </button>
              </div>
              <ul className="playlist-list">
                {playlist.map((song, idx) => (
                  <li
                    key={idx}
                    className={currentSongIndex === idx ? "active-song" : ""}
                    onClick={() => {
                      setCurrentSongIndex(idx);
                      setIsPlaying(true);
                    }}
                  >
                    0{idx + 1} {song.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* === RIGHT COLUMN === */}
        <div className="right-column">
          {/* HELLO.exe - Happy Birthday */}
          <div className="retro-window">
            <div className="window-bar">
              <span>📁 HELLO1.exe</span>
              <div className="window-buttons">
                <button>_</button>
                <button>□</button>
              </div>
            </div>
            <div className="window-content hero-content" style={{background: "#fff8e7"}}>
              <div style={{fontSize: "10px", letterSpacing: "2px", marginBottom: "8px", fontFamily: "'Courier Prime', monospace"}}>
                ★ A SPECIAL DAY FOR A SPECIAL MOA ★
              </div>
              <h1 className="pixel-title">HAPPY BIRTHDAY</h1>
              <h2 className="subtitle">Otilia ♡</h2>
              <p className="korean-text">생일 축하해! · La mulți ani, superstar!</p>
              <div className="countdown-container">
                <div className="countdown-box"><span>{String(timeLeft.days).padStart(2, "0")}</span><small>zile</small></div>
                <div className="countdown-box"><span>{String(timeLeft.hours).padStart(2, "0")}</span><small>ore</small></div>
                <div className="countdown-box"><span>{String(timeLeft.mins).padStart(2, "0")}</span><small>min</small></div>
                <div className="countdown-box"><span>{String(timeLeft.secs).padStart(2, "0")}</span><small>sec</small></div>
              </div>
            </div>
          </div>

          {/* Dream Chapter BMP */}
          <div className="retro-window">
            <div className="window-bar">
              <span>📁 dream_chapter.bmp</span>
              <div className="window-buttons">
                <button>_</button>
                <button>□</button>
              </div>
            </div>
            <div className="window-content" style={{background: "#2c2c2c", color: "#e8dcc4", padding: "20px", textAlign: "center", minHeight: "160px"}}>
              <div style={{position: "relative", height: "120px", marginBottom: "10px"}}>
                {/* Interactive stars */}
                {CHAPTER_STARS.map((pos, i) => {
                  const isLit = litChapterStars[i];
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleChapterStarClick(i)}
                      className={`chapter-star-btn ${isLit ? "lit" : ""}`}
                      style={{ top: pos.top, left: pos.left }}
                      title={isLit ? "Stinge steaua" : "Aprinde steaua"}
                    >
                      ✦
                    </button>
                  );
                })}
                {/* Paper planes decoration */}
                <div style={{position: "absolute", top: "30%", left: "20%", fontSize: "32px", color: "#c8a86e", transform: "rotate(-20deg)", pointerEvents: "none"}}>✈</div>
                <div style={{position: "absolute", top: "40%", right: "25%", fontSize: "24px", color: "#87ceeb", transform: "rotate(15deg)", pointerEvents: "none"}}>✈</div>
                <div style={{position: "absolute", bottom: "20%", left: "50%", fontSize: "28px", color: "#f0d878", transform: "rotate(-10deg)", pointerEvents: "none"}}>✈</div>
              </div>
              <div style={{fontFamily: "'VT323', monospace", fontSize: "20px", letterSpacing: "2px", marginBottom: "5px"}}>
                LOVE ♡ DREAM ♡ TOGETHER
              </div>
              <div style={{fontSize: "11px", fontFamily: "'Courier Prime', monospace", display: "flex", justifyContent: "center", alignItems: "center", gap: "8px"}}>
                <span>THE DREAM CHAPTER: OTILIA · {litChapterStars.filter(Boolean).length}/5 ★</span>
                {litChapterStars.some(Boolean) && (
                  <button
                    type="button"
                    className="chapter-reset-btn"
                    onClick={() => setLitChapterStars([false, false, false, false, false])}
                    title="Resetează stelele"
                  >
                    ↻
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Widgets Row */}
          <div className="bottom-widgets-grid">
            {/* Secret Code / Calculator */}
            <div className="retro-window">
              <div className="window-bar">
                <span>📁 secret_code.exe</span>
                <div className="window-buttons">
                  <button>_</button>
                  <button>□</button>
                </div>
              </div>
              <div className="calculator">
                <div className="calc-display">{calcDisplay}</div>
                <div className="calc-grid">
                  <button className="calc-btn" onClick={() => handleCalcPress("0")}>0</button>
                  <button className="calc-btn" onClick={() => handleCalcPress("X")}>X</button>
                  <button className="calc-btn" onClick={() => handleCalcPress("1")}>1</button>
                  <button
                    className="calc-btn accent"
                    onClick={() => {
                      if (calcDisplay === "0X1") {
                        triggerFallingStars();
                      }
                      setCalcDisplay("0X1 = LOVESONG ♡");
                    }}
                  >
                    <span style={{fontSize: "18px"}}>♡</span>
                  </button>
                  <button className="calc-btn" onClick={() => handleCalcPress("2")}>2</button>
                  <button className="calc-btn" onClick={() => handleCalcPress("6")}>6</button>
                  <button className="calc-btn" onClick={() => handleCalcPress("+")}>+</button>
                  <button className="calc-btn" onClick={() => handleCalcPress("★")}>★</button>
                  <button className="calc-btn" onClick={() => setCalcDisplay("Hey Otilia,")}>C</button>
                </div>
              </div>
            </div>

            {/* Cake */}
            <div className="retro-window">
              <div className="window-bar">
                <span>📁 cake.exe</span>
                <div className="window-buttons">
                  <button>_</button>
                  <button>□</button>
                </div>
              </div>
              <div className="window-content text-center">
                <div className="interactive-cake" aria-label="Tort aniversar interactiv">
                  <div className="cake-candles-row">
                    {litCandles.map((isLit, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className={`cake-candle-btn ${isLit ? "lit" : ""}`}
                        onClick={() => handleCandleClick(idx)}
                        title={isLit ? `Stinge lumânarea ${idx + 1}` : `Aprinde lumânarea ${idx + 1}`}
                      >
                        <span className="candle-flame">{isLit ? "🔥" : "·"}</span>
                        <span className="candle-stick"></span>
                      </button>
                    ))}
                  </div>
                  <div className="cake-frosting"></div>
                  <div className="cake-body">♡ ★ ♡</div>
                  <div className="cake-plate"></div>
                </div>
                <div className="widget-desc" style={{fontStyle: "italic", marginBottom: "8px"}}>
                  {litCandles.every(Boolean)
                    ? "Dorința ta s-a aprins! ✦ (5/5)"
                    : `Aprinde lumânările pe rând (${litCandles.filter(Boolean).length}/5)`}
                </div>
                <button
                  className="retro-btn pink-btn"
                  onClick={() => {
                    if (litCandles.some(Boolean)) {
                      setLitCandles([false, false, false, false, false]);
                    } else {
                      setLitCandles([true, true, true, true, true]);
                      triggerConfetti();
                    }
                  }}
                >
                  {litCandles.some(Boolean) ? "Suflă lumânările" : "Aprinde toate"}
                </button>
              </div>
            </div>

            {/* Magic Island */}
            <div className="retro-window">
              <div className="window-bar">
                <span>📁 magic_island.exe</span>
                <div className="window-buttons">
                  <button>_</button>
                  <button>□</button>
                </div>
              </div>
              <div className="window-content text-center" style={{background: "#ece4d0"}}>
                <div style={{fontSize: "24px", marginBottom: "8px", color: "#c8a86e"}}>✦</div>
                <div className="widget-desc" style={{fontStyle: "italic", marginBottom: "10px"}}>
                  Somewhere, together
                </div>
                <div style={{display: "flex", gap: "3px", justifyContent: "center", marginBottom: "10px"}}>
                  {[...Array(8)].map((_, i) => (
                    <div key={i} style={{width: "8px", height: "4px", background: i < 4 ? "#2c2c2c" : "#c0c0c0", border: "1px solid #808080"}}></div>
                  ))}
                </div>
                <button className="retro-btn grey-btn" onClick={() => {}}>Resetează</button>
              </div>
            </div>
          </div>

          {/* Journal de urari */}
          <div className="retro-window">
            <div className="window-bar">
              <span>📁 journal_de_urari.exe</span>
              <div className="window-buttons">
                <button>_</button>
                <button>□</button>
              </div>
            </div>
            <div className="window-content" style={{background: "#fff8e7", padding: "0"}}>
              <div className="nav-tabs" style={{borderBottom: "1px solid #808080"}}>
                <span style={{fontSize: "10px", fontFamily: "'Courier Prime', monospace", color: "#000080", letterSpacing: "1px"}}>FILE 01 / WITH LOVE</span>
              </div>
              <div style={{padding: "20px", textAlign: "center"}}>
                <h2 style={{fontFamily: "'VT323', monospace", fontSize: "28px", margin: "0 0 15px 0", color: "#2c2c2c"}}>Jurnalul de urări</h2>
                <div className="notepad" style={{maxWidth: "500px", margin: "0 auto", minHeight: "120px", display: "flex", alignItems: "center", justifyContent: "center"}}>
                  <p style={{fontFamily: "'Courier Prime', monospace", fontSize: "15px", color: "#2c2c2c", position: "relative", zIndex: "1", fontStyle: "italic", lineHeight: "1.6"}}>
                    {journalPages[journalPage - 1] || journalPages[0]}
                  </p>
                </div>
                <div style={{display: "flex", justifyContent: "center", gap: "8px", marginTop: "15px", alignItems: "center"}}>
                  <button className="retro-btn" onClick={() => setJournalPage(Math.max(1, journalPage - 1))}>◀</button>
                  <span style={{fontFamily: "'VT323', monospace", fontSize: "16px", background: "#2c2c2c", color: "#e8dcc4", padding: "4px 12px"}}>{journalPage}/3</span>
                  <button className="retro-btn" onClick={() => setJournalPage(Math.min(3, journalPage + 1))}>▶</button>
                </div>
              </div>
            </div>
          </div>

          {/* Guestbook / Polaroid Wall Collage */}
          <div className="retro-window" id="wishes">
            <div className="window-bar">
              <span>📁 guestbook ♡ polaroid_wall.exe</span>
              <div className="window-buttons">
                <button>_</button>
                <button>□</button>
              </div>
            </div>
            <div className="window-content" style={{background: "#f5f0e1"}}>
              <form onSubmit={handleAddWish} className="wish-form">
                <input
                  type="text"
                  placeholder="Numele tău..."
                  value={newWishName}
                  onChange={(e) => setNewWishName(e.target.value)}
                  className="retro-input-name"
                />
                <div className="wish-input-row">
                  <input
                    type="text"
                    placeholder="Lipește o amintire sau urare pe perete..."
                    value={newWishText}
                    onChange={(e) => setNewWishText(e.target.value)}
                    className="retro-input-text"
                  />
                  <button type="submit" className="retro-btn green-btn">Lipește ★</button>
                </div>
              </form>

              <div className="polaroid-wall" id="memories">
                <div className="polaroid-wall-header">
                  <span>✦ THE STARSEEKERS WALL · AMINTIRI LIPITE ✦</span>
                  <span>☾ TXT EDITION</span>
                </div>
                <div className="polaroid-collage-grid">
                  {wishes.map((w, idx) => (
                    <div
                      key={idx}
                      className="wall-polaroid"
                      style={{ "--tilt": w.tilt || "-2deg" }}
                    >
                      <div
                        className="washi-tape"
                        style={{ background: w.tape || TAPE_COLORS[0] }}
                      ></div>
                      <div className="wall-polaroid-photo">
                        <PolaroidArt theme={w.theme || "starlight"} />
                      </div>
                      <div className="wall-polaroid-caption">
                        <p className="wall-polaroid-text">“{w.text}”</p>
                        <div className="wall-polaroid-meta">
                          <span>♡ {w.name}</span>
                          <span>{w.tag || "MOA ★"}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* === MEMORY ARCHIVE (shown inline or can be toggled) === */}
      {showArchive && (
        <div className="retro-window" id="archive-memories" style={{margin: "0 8px 8px"}}>
          <div className="window-bar">
            <span>📁 Arhiva de amintiri</span>
            <div className="window-buttons">
              <button onClick={() => setShowArchive(false)}>✕</button>
            </div>
          </div>
          <div className="archive-grid">
            {memories.map((mem, idx) => (
              <div key={idx} className="archive-card">
                <div className="polaroid">
                  <div style={{height: "120px", background: mem.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "32px", border: "1px solid #808080"}}>
                    ✈
                  </div>
                  <div className="polaroid-caption">{mem.title}</div>
                </div>
                <div style={{fontFamily: "'VT323', monospace", fontSize: "14px", color: "#2c2c2c", marginTop: "6px"}}>
                  {mem.year}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* === FOOTER / STATUS BAR === */}
      <div className="window-bar bottom-status-bar" style={{margin: "4px"}}>
        <span>★ La mulți ani, Otilia! · Tomorrow, together.</span>
        <span style={{marginLeft: "auto"}}>✈ made with love</span>
      </div>

      {showFallingStars && (
        <div className="falling-stars-overlay" aria-hidden="true">
          {FALLING_STARS.map((star) => (
            <span
              key={star.id}
              className="falling-star"
              style={{
                left: star.left,
                animationDelay: star.delay,
                animationDuration: star.duration,
                fontSize: star.size,
                color: star.color,
                "--drift": star.drift
              }}
            >
              {star.symbol}
            </span>
          ))}
        </div>
      )}

      {showConfetti && (
        <div className="confetti-overlay" aria-hidden="true">
          {CONFETTI_PIECES.map((piece) => (
            <span
              key={piece.id}
              className="confetti-piece"
              style={{
                left: piece.left,
                animationDelay: piece.delay,
                animationDuration: piece.duration,
                backgroundColor: piece.color,
                width: piece.size,
                height: piece.size,
                "--drift": piece.drift
              }}
            />
          ))}
        </div>
      )}
    </div>
  );
}



