const express = require('express');
const app = express();

app.use(express.json());

// Root endpoint test
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Mobara API is working on Vercel!',
    timestamp: new Date()
  });
});

// API status endpoint
app.get('/api', (req, res) => {
  res.json({ success: true, version: '1.0.0' });
});

module.exports = app;
