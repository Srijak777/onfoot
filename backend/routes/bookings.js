const express = require('express');
const Booking = require('../models/Booking');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { court, date, time } = req.body;
    await Booking.create({ court, date, time, player: req.user.id });
    res.status(201).json({ message: 'Court booked' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ message: 'This slot is already booked' });
    }
    res.status(400).json({ message: 'Please fill all fields' });
  }
});

module.exports = router;
