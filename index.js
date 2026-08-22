const express = require('express');
const app = express();

app.use(express.json());

app.get('/api', (req, res) => {
  res.json({ status: 'success', message: 'Mobara API is running successfully!' });
});

app.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  res.json({ token: 'mock-jwt-token-123', user: { email } });
});

module.exports = app;
