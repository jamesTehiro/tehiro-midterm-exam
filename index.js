const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());


let video_games = [
  { id: 201, title: "The Witcher 3: Wild Hunt", platform: "PC, PlayStation, Xbox", genre: "RPG", release_year: 2015, quantity: 250, publisher: "CD Projekt Red" },
  { id: 202, title: "Grand Theft Auto V", platform: "PC, PlayStation, Xbox", genre: "Action-Adventure", release_year: 2013, quantity: 300, publisher: "Rockstar Games" },
  { id: 203, title: "Minecraft", platform: "Multi-platform", genre: "Sandbox", release_year: 2011, quantity: 500, publisher: "Mojang Studios" },
  { id: 204, title: "Red Dead Redemption 2", platform: "PC, PlayStation, Xbox", genre: "Action-Adventure", release_year: 2018, quantity: 180, publisher: "Rockstar Games" },
  { id: 205, title: "The Legend of Zelda: Breath of the Wild", platform: "Nintendo Switch", genre: "Action-Adventure", release_year: 2017, quantity: 220, publisher: "Nintendo" },
  { id: 206, title: "Cyberpunk 2077", platform: "PC, PlayStation, Xbox", genre: "RPG", release_year: 2020, quantity: 150, publisher: "CD Projekt" },
  { id: 207, title: "Elden Ring", platform: "PC, PlayStation, Xbox", genre: "Action RPG", release_year: 2022, quantity: 190, publisher: "Bandai Namco Entertainment" },
  { id: 208, title: "Stardew Valley", platform: "Multi-platform", genre: "Simulation RPG", release_year: 2016, quantity: 280, publisher: "ConcernedApe" },
  { id: 209, title: "Animal Crossing: New Horizons", platform: "Nintendo Switch", genre: "Simulation", release_year: 2020, quantity: 175, publisher: "Nintendo" }
];


app.get('/api/developer', (req, res) => {
  res.json({ developer: "Your Full Name Here" });
});


app.get('/api/video_games', (req, res) => {
  res.json(video_games);
});


app.get('/api/video_games/most-released', (req, res) => {
  const result = video_games.filter(game => game.quantity > 200);
  res.json(result);
});


app.get('/api/video_games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const game = video_games.find(g => g.id === id);
  if (!game) return res.status(404).json({ message: "Game not found" });
  res.json(game);
});


app.post('/api/video_games/add', (req, res) => {
  const newGame = req.body;
  video_games.push(newGame);
  res.status(201).json({ message: "Game added successfully", game: newGame });
});


app.put('/api/video_games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = video_games.findIndex(g => g.id === id);

  if (index === -1) return res.status(404).json({ message: "Game not found" });

  video_games[index] = { ...video_games[index], ...req.body };
  res.json({ message: "Game updated successfully", game: video_games[index] });
});


app.delete('/api/video_games/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = video_games.findIndex(g => g.id === id);

  if (index === -1) return res.status(404).json({ message: "Game not found" });

  const deleted = video_games.splice(index, 1);
  res.json({ message: "Game deleted successfully", deleted });
});


app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
