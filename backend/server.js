require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routes/auth');
const { protect, allowRoles } = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.send('ONFOOT API is running'));
app.use('/api/auth', authRoutes);
app.use('/api/courts', require('./routes/courts'));
app.use('/api/bookings', require('./routes/bookings'));
app.get('/api/me', protect, (req, res) => res.json({ loggedInAs: req.user }));
app.get('/api/owner-area', protect, allowRoles('owner', 'admin'), (req, res) =>
  res.json({ message: 'Welcome to the owner area' })
);

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(process.env.PORT, () =>
      console.log('Server running on port ' + process.env.PORT)
    );
  })
  .catch((err) => console.log('Database error:', err.message));
