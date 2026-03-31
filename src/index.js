const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'kirana-connect-backend',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Kirana Connect API',
    version: '1.0.0'
  });
});

app.listen(PORT, () => {
  console.log(`Kirana Connect server running on port ${PORT}`);
});

module.exports = app;
