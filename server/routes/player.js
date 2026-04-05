const express = require('express');
const router = express.Router();
const { players, leaderboard } = require('../data/mockData');

router.get('/', (req, res) => {
  res.json(players[0]);
});

router.get('/:id', (req, res) => {
  const player = players.find(p => p.id === req.params.id) || players[0];
  res.json(player);
});

router.get('/leaderboard/top', (req, res) => {
  res.json(leaderboard);
});

module.exports = router;
