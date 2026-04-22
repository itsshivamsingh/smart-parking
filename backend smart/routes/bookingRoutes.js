const express = require('express');
const Booking = require('../models/Booking');
const Slot = require('../models/Slot');
const auth = require('../middleware/auth');

const router = express.Router();

// POST /api/bookings/book - Book a slot
router.post('/book', auth, async (req, res) => {
  try {
    const { slot_id, start_time, end_time } = req.body;

    // Find the slot
    const slot = await Slot.findById(slot_id);
    if (!slot) return res.status(404).json({ error: 'Slot not found' });

    // Check if slot is already occupied
    if (slot.status === 'occupied') return res.status(400).json({ error: 'Slot is already occupied' });

    // Check for overlapping bookings
    const overlapping = await Booking.findOne({
      slot_id,
      $or: [
        { start_time: { $lt: new Date(end_time), $gte: new Date(start_time) } },
        { end_time: { $gt: new Date(start_time), $lte: new Date(end_time) } },
        { start_time: { $lte: new Date(start_time) }, end_time: { $gte: new Date(end_time) } }
      ]
    });

    if (overlapping) return res.status(400).json({ error: 'Slot is already booked in this time range' });

    // Create booking
    const booking = new Booking({
      user_id: req.user.id,
      slot_id,
      start_time: new Date(start_time),
      end_time: new Date(end_time)
    });
    await booking.save();

    // Update slot status to occupied
    slot.status = 'occupied';
    await slot.save();

    res.status(201).json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /api/bookings/cancel - Cancel a booking
router.post('/cancel', auth, async (req, res) => {
  try {
    const { booking_id } = req.body;

    // Find and delete the booking
    const booking = await Booking.findOneAndDelete({ _id: booking_id, user_id: req.user.id });
    if (!booking) return res.status(404).json({ error: 'Booking not found or not authorized' });

    // Update slot status to empty
    const slot = await Slot.findById(booking.slot_id);
    slot.status = 'empty';
    await slot.save();

    res.json({ message: 'Booking cancelled successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET /api/bookings/my-bookings - Get bookings for the authenticated user
router.get('/my-bookings', auth, async (req, res) => {
  try {
    const bookings = await Booking.find({ user_id: req.user.id }).populate('slot_id');
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;