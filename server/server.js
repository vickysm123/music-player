const express = require("express");
const path = require("path"); // NEW
const songs = require("./songs.json");
const app = express();
const PORT = 3001;

app.use(express.static(path.join(__dirname, "public")));


// NEW: Ella songs-um tharunna route
app.get("/api/songs", (req, res) => {
  res.json(songs);
});

app.get("/api/songs/:id", (req, res) => {
  const id = Number(req.params.id);
  const song = songs.find((s) => s.id === id);

  if (!song) {
    return res.status(404).json({ message: "Song Not Found" });
  }

  res.json(song);
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
module.exports = app;