const express = require('express');
const Slot = require('../models/Slot');

const router = express.Router();
 
// GET /api/slots - Get all slots
router.get('/', async (req, res) => {
  try {
    const slots = await Slot.find();
    res.json(slots);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/slots/add-slot - Add a new slot (admin purpose)
router.post('/add-slot', async (req, res) => {
  try {
    const { slot_id } = req.body;

    // Create new slot
    const slot = new Slot({ slot_id });
    await slot.save();

    res.status(201).json(slot);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;