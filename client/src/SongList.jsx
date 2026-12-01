function SongList({ songs, onSelect }) {
  return (
    <div>
      <h2 className="my_song">Songs</h2>
      <ul>
        {songs.map((song, index) => (
          <li key={song.id} className="song-item" onClick={ () => onSelect(index)}>
            <img src={`/covers/${song.cover}`} alt={song.title} />
            {song.title} - {song.artist}
          </li>
        ))}
      </ul>
    </div>
  );
}
export default SongList;
