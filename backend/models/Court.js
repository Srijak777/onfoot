const mongoose = require('mongoose');

const courtSchema = new mongoose.Schema({
  name: { type: String, required: true },
  sport: { type: String, enum: ['Futsal', 'Pickleball', 'Basketball', 'Cricket'], default: 'Futsal' },
  location: { type: String, required: true },
  price: { type: String, required: true },
  opens: String,
  closes: String
});

module.exports = mongoose.model('Court', courtSchema);