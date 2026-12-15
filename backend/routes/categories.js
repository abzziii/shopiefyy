const router = require('express').Router();
const Category = require('../models/category');

router.get('/', async (req, res) => {
  try {
    res.json(await Category.find());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;