const express = require('express');
const cors = require('cors');
require('dotenv').config({ override: true });

const analyzeRoute = require('./routes/analyze');
const thoughtsRoute = require('./routes/thoughts');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));
app.use(express.json());

app.use('/api', analyzeRoute);
app.use('/api', thoughtsRoute);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`MindSpace AI server running on port ${PORT}`);
});
