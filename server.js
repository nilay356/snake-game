const express = require('express');
const path = require('path');
const app = express();

const PORT = 3000; // Change this if needed

app.use(express.static(path.join(__dirname, 'public')));

app.get('/:id', (req, res) => {
  res.send(`You requested ${req.params.id}`);
});


app.listen(PORT, () => {
  const localIP = require('os')
    .networkInterfaces()['Wi-Fi']
    ?.find(ip => ip.family === 'IPv4' && !ip.internal)?.address || 'localhost';

  console.log(`✅ Game running at:`);
  console.log(`   http://localhost:${PORT}`);
  console.log(`   http://${localIP}:${PORT} (use this on your phone over Wi-Fi)`);
});
