const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: String,
  image: String,
  price: Number,
  oldPrice: Number,
  rating: Number,
  reviews: Number,
  isNewArrival: Boolean,
  isBestSeller: Boolean,
  description: String,
  category: String,
  specialtag: String,
});

module.exports = mongoose.model('Product', productSchema);