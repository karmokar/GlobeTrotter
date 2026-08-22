require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());

app.use('/api', routes);

app.get('/', (req, res) => res.send('GlobeTrotter API running'));

const PORT = process.env.PORT || 5000;

sequelize.sync({ alter: true })
  .then(() => {
    console.log('DB synced');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch(err => console.error('DB sync failed:', err));