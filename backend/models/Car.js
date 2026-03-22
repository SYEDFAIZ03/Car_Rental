const mongoose = require('mongoose');

const carSchema = new mongoose.Schema({
  name: { type: String, required: true },
  brand: { type: String, required: true },
  model: { type: String, required: true },
  year: { type: Number, required: true },
  type: { type: String, enum: ['Sedan', 'SUV', 'Hatchback', 'Luxury', 'Electric', 'Convertible'], required: true },
  transmission: { type: String, enum: ['Automatic', 'Manual'], required: true },
  fuel: { type: String, enum: ['Petrol', 'Diesel', 'Electric', 'Hybrid'], required: true },
  seats: { type: Number, required: true },
  pricePerDay: { type: Number, required: true },
  image: { type: String, required: true },
  description: { type: String, default: '' },
  features: [{ type: String }],
  available: { type: Boolean, default: true },
  rating: { type: Number, default: 4.5 },
  location: { type: String, default: 'Mysuru, Karnataka' },
}, { timestamps: true });

module.exports = mongoose.model('Car', carSchema);
