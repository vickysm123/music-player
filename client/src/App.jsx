import { useState, useEffect } from "react";
import SongList from "./SongList";
import Player from "./Player";
import "./App.css";

function App() {
  const [songs, setSongs] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  useEffect(() => {
    fetch("/api/songs")
      .then((res) => res.json())
      .then((data) => setSongs(data));
  }, []);
  const currentSong = songs[currentIndex];
  if (!currentSong) {
    return <p>Loading Songs...</p>;
  }
  const playSong = (index) => {
    setCurrentIndex(index);
  };
  const playNext =()=>{
    setCurrentIndex((currentIndex + 1) % songs.length);
  };
  const playPrev = () => {
  setCurrentIndex((currentIndex - 1 + songs.length) % songs.length);
};
const [isShuffle, setIsShuffle] = useState(false);
  return (
    <div className="app">
       <Player song={currentSong} onNext={playNext} onPrev={playPrev} />
      <SongList songs={songs} onSelect={playSong} />     
    </div>
  );
}
export default App;
