const mongoose = require('mongoose');

// Oru user-ku oru document: avaroda bag, wishlist
const userDataSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId,
     ref: 'User', 
     required: true, 
     unique: true },
  bag: [{
    _id: false,
    product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product' },
    qty: { type: Number, min: 1 }
  }],
  wishlist: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }]
});

module.exports = mongoose.model('UserData', userDataSchema);