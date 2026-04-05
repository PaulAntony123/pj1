const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/player', require('./routes/player'));
app.use('/api/news', require('./routes/news'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ONLINE', version: '4.0.1', season: 4 });
});

app.listen(PORT, () => {
  console.log(`[COD HUB API] Server online → http://localhost:${PORT}`);
});
