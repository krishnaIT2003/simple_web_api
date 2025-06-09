const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.static('public'));

app.get('/api', (req, res) => {
  res.send('Hello from DevOps 🚀');
});

app.listen(port, () => {
  console.log(`App running on http://localhost:${port}`);
});
