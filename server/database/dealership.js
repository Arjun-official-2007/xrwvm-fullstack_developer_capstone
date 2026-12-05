const mongoose = require('mongoose');

const dealerships = new mongoose.Schema({
  id: { type: Number, required: true, unique: true },
  city: { type: String, required: true },
  state: { type: String, required: true },
  st: { type: String, required: true },
  address: { type: String, required: true },
  zip: { type: String, required: true },
  lat: { type: String },
  long: { type: String },
  short_name: { type: String },
  full_name: { type: String, required: true }
});

module.exports = mongoose.model('dealerships', dealerships);
