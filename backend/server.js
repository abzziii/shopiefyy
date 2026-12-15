require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');


const app = express();
const PORT = process.env.PORT || 5000;

const authRoutes = require('./routes/auth');

// 1. Allow Angular (localhost:4200) to talk to this backend
app.use(cors({
  origin: 'http://localhost:4200',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));

// 2. Parse incoming JSON from Angular
app.use(express.json());
app.use('/', authRoutes);
// 3. Example API endpoint
app.get('/api/items', (req, res) => {
  res.json([{ id: 1, name: 'Connected to Backend!' }]);
});

// 4. Connect Mongoose using your server string in .env
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log(' MongoDB Connected');
    app.listen(PORT, () => console.log(` Backend running on http://localhost:${PORT}`));
  })
  .catch(err => console.error(' DB Error:', err.message));

  app.use('/products', require('./routes/products'));
  app.use('/categories', require('./routes/categories'));
  app.use('/orders', require('./routes/orders'));
  app.use('/my', require('./routes/my'));