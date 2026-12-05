import React, { useRef, useState } from "react";
import "./Music.css";

const Music = ({ songs }) => {
  const musicRef = useRef(null);

  const [currentSong, setCurrentSong] = useState(null);
  const [songPlay, setSongPlay] = useState(false);

  const handleMusic = (song) => {
    if (currentSong?.id === song.id) {
      if (songPlay) {
        musicRef.current.pause();
        setSongPlay(false);
      } else {
        musicRef.current.play();
        setSongPlay(true);
      }
    } else {
      musicRef.current.src = song.audio;
      musicRef.current.play();

      setCurrentSong(song);
      setSongPlay(true);
    }
  };

  return (
    <section className="music-app" id="music">
      <h1>My Music Player 🎵</h1>
      <p className="subtitle">Listen to your favourite songs</p>

      <audio ref={musicRef} />

      <div className="music-container">
        {songs.map((song) => (
          <div className="music-card" key={song.id}>
            <img
              src={song.image}
              alt={song.name}
              onClick={() => handleMusic(song)}
            />

            <h2>{song.name}</h2>

            <button onClick={() => handleMusic(song)}>
              {currentSong?.id === song.id && songPlay ? "⏸ Pause" : "▶ Play"}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Music;
