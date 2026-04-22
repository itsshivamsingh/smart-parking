const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  slot_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Slot', required: true },
  start_time: { type: Date, required: true },
  end_time: { type: Date, required: true }
});

module.exports = mongoose.model('Booking', bookingSchema);