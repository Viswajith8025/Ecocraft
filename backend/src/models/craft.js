const mongoose = require('mongoose');

const craftSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  materials: [String],
  steps: [String],
  images: [String],
  price: { type: Number, default: 0 },
  craftsman: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Craft', craftSchema);
