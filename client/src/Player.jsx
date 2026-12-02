import { useRef, useState, useEffect } from "react";
import { FaPlay, FaPause, FaStepBackward, FaStepForward } from "react-icons/fa";
const formatTime = (time) => {
  if (!time) return "0:00";
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60)
    .toString()
    .padStart(2, "0");
  return `${minutes}:${seconds}`;
};
function Player({ song, onNext, onPrev }) {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };
  const handleTimeUpdate = () => {
    setCurrentTime(audioRef.current.currentTime);
  };

  const handleLoadedMetadata = () => {
    setDuration(audioRef.current.duration);
  };
  const handleSeek = (e) => {
    const newTime = Number(e.target.value);
    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };
 const handleVolume = (e) => {
  const newVolume = Number(e.target.value);
  audioRef.current.volume = newVolume;
  setVolume(newVolume);
};
  useEffect(() => {
    audioRef.current
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [song]);
  return (
    <div className="player">
      <img src={`/covers/${song.cover}`} alt={song.title} className="cover" />
      <h2>{song.title}</h2>
      <p className="artist">{song.artist}</p>
      <div className="progress">
        <input
          type="range"
          min="0"
          max={duration}
          value={currentTime}
          onChange={handleSeek}
        />
        <div className="time">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>
      <div className="volume">
  <input
  type="range"
  min="0"
  max="1"
  step="0.01"
  value={volume}
  onChange={handleVolume}
  style={{
    background: `linear-gradient(to right, #facc15 ${volume * 100}%, #444 ${volume * 100}%)`,
  }}
/>
</div>
      <audio
        ref={audioRef}
        src={`/music/${song.file}`}
        onEnded={onNext}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
      />
      <div className="controls">
        <button onClick={onPrev} aria-label="Previous">
          <FaStepBackward />
        </button>
        <button
          onClick={togglePlay}
          className="play-btn"
          aria-label={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <FaPause /> : <FaPlay />}
        </button>
        <button onClick={onNext} aria-label="Next">
          <FaStepForward />
        </button>
      </div>
    </div>
  );
}
export default Player;
