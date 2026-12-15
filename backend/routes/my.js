const auth = require('../middleware/auth');
const UserData = require('../models/userData');
require('../models/product');
const router = require('express').Router();

router.use(auth);

const save = (userId, data) =>
  UserData.updateOne(
    { user: userId },
     data, { upsert: true, runValidators: true });

router.get('/bag', async (req, res) => {
  try {
    const data = await UserData.findOne({ user: req.userId }).populate('bag.product');
    // Delete aana products-a eduthudurom
    res.json(data ? data.bag.filter(i => i.product) : []);
  } 
  catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/bag', async (req, res) => {
  try {
    await save(req.userId, { bag: req.body.items });
    res.json({ message: 'Saved' });
  } 
  catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/wishlist', async (req, res) => {
  try {
    const data = await UserData.findOne({ user: req.userId }).populate('wishlist');
    res.json(data ? data.wishlist : []);
  } 
  catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/wishlist', async (req, res) => {
  try {
    await save(req.userId, { wishlist: req.body.ids });
    res.json({ message: 'Saved' });
  } 
  catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;