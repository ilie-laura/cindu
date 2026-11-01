import React, { useState, useEffect } from 'react';
import './App.css';

export default function App() {

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [candlesBlown, setCandlesBlown] = useState(false);
  const [catFed, setCatFed] = useState(false);
  const [catCount, setCatCount] = useState(0);
  const [wishes, setWishes] = useState([
    { name: "Maria", text: "La mulți ani! Să ai parte de tot ce îți dorești! 💕" },
    { name: "Andrei", text: "Miau-miau, multă fericire 🐾" }
  ]);
  const [newWishText, setNewWishText] = useState("");
  const [newWishName, setNewWishName] = useState("");

  const playlist = [
    { title: "Super Shy - NewJeans", duration: "02:34" },
    { title: "Ditto - NewJeans", duration: "03:05" },
    { title: "Magnetic - ILLIT", duration: "02:40" },
    { title: "Super Shy - NewJeans", duration: "02:34" }
  ];

  // Timer pentru numărătoare inversă aniversară
  const [timeLeft, setTimeLeft] = useState({ days: 232, hours: 3, mins: 57, secs: 58 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        return { ...prev, secs: 59 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleAddWish = (e) => {
    e.preventDefault();
    if (!newWishText.trim()) return;
    setWishes([{ name: newWishName.trim() || "Anonim", text: newWishText.trim() }, ...wishes]);
    setNewWishText("");
    setNewWishName("");
  };

  return (
    <div className="retro-container">
      {/* Bara de sus a ferestrei principale */}
      <div className="window-bar top-bar">
        <span> https://la-multi-ani-Otilia.mo</span>
        <div className="window-buttons">
          <button><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash" viewBox="0 0 16 16">
  <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/>
</svg></button>
          <button><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-window-fullscreen" viewBox="0 0 16 16">
  <path d="M3 3.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m1.5 0a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m1 .5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1"/>
  <path d="M.5 1a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5v-13a.5.5 0 0 0-.5-.5zM1 5V2h14v3zm0 1h14v8H1z"/>
</svg></button>
          <button><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
  <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
</svg></button>
        </div>
      </div>

      
      <nav className="retro-menu">
        <a href="#home">Home</a>
        <a href="#playlist">Playlist</a>
        <a href="#wishes">Wishes</a>
        <a href="#gallery">Gallery</a>
      
      </nav>

      <div className="main-grid">
        {/* Coloana Stângă */}
        <div className="left-column">
          {/* Caseta Profil / Poză Pisică */}
          <div className="retro-box profile-box">
            <div className="avatar-frame">
              <img 
                src="./pfp.jpg"
                alt="Cat Star" 
              />
            </div>
            <div className="profile-name">Otiliaa</div>
            <div className="profile-date">Birthday: 22 June 2027</div>
          </div>

          {/* Player Muzical */}
          <div className="retro-box music-player" id="playlist">
            <div className="player-title">NOW PLAYING: ♪</div>
            <div className="song-playing-name">{playlist[currentSongIndex].title}</div>
            
            <div className="equalizer-bars">
              <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
            </div>

            <div className="player-controls">
              <button onClick={() => setCurrentSongIndex((currentSongIndex - 1 + playlist.length) % playlist.length)}>⏮</button>
              <button onClick={() => setIsPlaying(!isPlaying)}>{isPlaying ? "⏸" : "▶"}</button>
              <button onClick={() => setCurrentSongIndex((currentSongIndex + 1) % playlist.length)}>⏭</button>
            </div>

            <ul className="playlist-list">
              {playlist.map((song, idx) => (
                <li 
                  key={idx} 
                  className={currentSongIndex === idx ? "active-song" : ""}
                  onClick={() => setCurrentSongIndex(idx)}
                >
                  0{idx + 1} - {song.title}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Coloana Dreaptă */}
        <div className="right-column">
          {/* Fereastra principală: Happy Birthday */}
          <div className="retro-window">
            <div className="window-bar">
              <span>📁 HELLO1.exe</span>
              <div className="window-buttons">
          <button><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-dash" viewBox="0 0 16 16">
  <path d="M4 8a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7A.5.5 0 0 1 4 8"/>
</svg></button>
          <button><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-window-fullscreen" viewBox="0 0 16 16">
  <path d="M3 3.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m1.5 0a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0m1 .5a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1"/>
  <path d="M.5 1a.5.5 0 0 0-.5.5v13a.5.5 0 0 0 .5.5h15a.5.5 0 0 0 .5-.5v-13a.5.5 0 0 0-.5-.5zM1 5V2h14v3zm0 1h14v8H1z"/>
</svg></button>
          <button><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" class="bi bi-x-lg" viewBox="0 0 16 16">
  <path d="M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"/>
</svg></button>
        </div></div>
            <div className="window-content hero-content">
              <h1 className="pixel-title">HAPPY BIRTHDAY</h1>
              <h2 className="subtitle">Otiliaa ♡</h2>
              <p className="korean-text">생일 축하해! · 생일을축하해요 · La mulți ani, superstar!</p>
              
              <div className="countdown-container">
                <div className="countdown-box"><span>{timeLeft.days}</span><small>ZILE</small></div>
                <div className="countdown-box"><span>{timeLeft.hours}</span><small>ORE</small></div>
                <div className="countdown-box"><span>{timeLeft.mins}</span><small>MIN</small></div>
                <div className="countdown-box"><span>{timeLeft.secs}</span><small>SEC</small></div>
              </div>
            </div>
          </div>

          {/* Banner mare cu pisici */}
          <div className="retro-banner-box" id="gallery">
            <div className="banner-inner">
              <img 
                src="https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800&auto=format&fit=crop&q=80" 
                alt="Birthday Party Cats" 
              />
              <div className="banner-overlay-text">
                <h3>HAPPY BIRTHDAY</h3>
                <p>LOVE ♡ DREAM ♡ TOGETHER</p>
              </div>
            </div>
          </div>

          {/* Secțiuni Inferioare: Tort & Hrănire */}
          <div className="bottom-widgets-grid">
            {/* Widget Tort */}
            <div className="retro-window">
              <div className="window-bar">
                <span>📁 cake.exe</span>
                <div className="window-buttons"><button>🗕</button><button>✕</button></div>
              </div>
              <div className="window-content text-center">
                <div className="cake-emoji">{candlesBlown ? "🎂 (Stinse)" : "🎂 🔥🔥🔥"}</div>
                <p className="widget-desc">Dorința ta secretă...</p>
                <button 
                  className="retro-btn pink-btn" 
                  onClick={() => setCandlesBlown(!candlesBlown)}
                >
                  {candlesBlown ? "Aprinde lumânările" : "Suflă lumânările"}
                </button>
              </div>
            </div>

            {/* Widget Hrănire Pisică */}
            <div className="retro-window">
              <div className="window-bar">
                <span>📁 Feed_the_cat.exe</span>
                <div className="window-buttons"><button>🗕</button><button>✕</button></div>
              </div>
              <div className="window-content">
                <p className="widget-desc">STATUS: {catFed ? "Mâncat cu poftă! 🐾" : "Îmi e foame! ~_~"}</p>
                <div className="progress-bar-container">
                  <div className="progress-fill" style={{ width: catFed ? '100%' : '30%' }}></div>
                </div>
                <div className="action-buttons-row">
                  <button 
                    className="retro-btn pink-btn" 
                    onClick={() => { setCatFed(true); setCatCount(c => c + 1); }}
                  >
                    💧 Hrănește ({catCount})
                  </button>
                  <button className="retro-btn grey-btn" onClick={() => setCatFed(false)}>Resetează</button>
                </div>
              </div>
            </div>
          </div>

          {/* Guestbook & Wishes */}
          <div className="retro-window" id="wishes">
            <div className="window-bar">
              <span>📁 guestbook ♡ wishes</span>
              <div className="window-buttons"><button>🗕</button><button>✕</button></div>
            </div>
            <div className="window-content">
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
                    placeholder="Scrie un gând frumos..." 
                    value={newWishText} 
                    onChange={(e) => setNewWishText(e.target.value)}
                    className="retro-input-text"
                  />
                  <button type="submit" className="retro-btn green-btn">Send</button>
                </div>
              </form>

              <div className="wishes-list">
                {wishes.map((w, idx) => (
                  <div key={idx} className="wish-bubble">
                    <span>💌 <b>{w.name}:</b> {w.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>

      
      <div className="window-bar bottom-status-bar">
        <span>🎵 audio theme: on</span>
        <span>made with 💖 in react</span>
      </div>
    </div>
  );
}