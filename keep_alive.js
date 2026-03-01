const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('¡Bot en línea! 🤖');
});

module.exports = app;