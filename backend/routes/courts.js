const express = require('express');
const Court = require('../models/Court');
const { protect, allowRoles } = require('../middleware/auth');

const router = express.Router();

router.post('/', protect, allowRoles('owner', 'admin'), async (req, res) => {
  try {
    await Court.create(req.body);
    res.status(201).json({ message: 'Court saved' });
  } catch (err) {
    res.status(400).json({ message: 'Please fill all fields' });
  }
});

router.get('/', async (req, res) => {
  const courts = await Court.find();
  res.json(courts);
});

module.exports = router;