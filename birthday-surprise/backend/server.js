const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Serve static memory images
app.use('/memories', express.static(path.join(__dirname, 'public/memories')));

// API: list all memory images
app.get('/api/memories', (req, res) => {
  const memoriesDir = path.join(__dirname, 'public/memories');
  
  if (!fs.existsSync(memoriesDir)) {
    return res.json({ memories: [] });
  }

  const files = fs.readdirSync(memoriesDir).filter(file => {
    const ext = path.extname(file).toLowerCase();
    return ['.jpg', '.jpeg', '.png', '.gif', '.webp'].includes(ext);
  });

  res.json({ memories: files.map(f => ({ filename: f, url: `/memories/${f}` })) });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Birthday Surprise Backend Running 🎂' });
});

app.listen(PORT, () => {
  console.log(`🎂 Birthday Surprise Backend running at http://localhost:${PORT}`);
});
