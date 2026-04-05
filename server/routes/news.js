const express = require('express');
const router = express.Router();
const { news, gameUpdates, highlights, seasonHighlights } = require('../data/mockData');

router.get('/', (req, res) => {
  const { category } = req.query;
  if (category && category !== 'All') {
    return res.json(news.filter(n => n.category === category));
  }
  res.json(news);
});

router.get('/updates', (req, res) => {
  res.json(gameUpdates);
});

router.get('/highlights', (req, res) => {
  res.json(highlights);
});

router.get('/season', (req, res) => {
  res.json(seasonHighlights);
});

module.exports = router;
