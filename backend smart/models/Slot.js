const mongoose = require('mongoose');

const slotSchema = new mongoose.Schema({
  slot_id: { type: String, required: true, unique: true },
  status: { type: String, enum: ['empty', 'occupied'], default: 'empty' }
});

module.exports = mongoose.model('Slot', slotSchema);