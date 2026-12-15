
const router = require('express').Router();
const Product = require('../models/product');

// 1. Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 2. Get Best Sellers
router.get('/best-sellers', async (req, res) => {
  try {
    const products = await Product.find({
      isBestSeller: true
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 3. Get New Arrivals
router.get('/new-arrivals', async (req, res) => {
  try {
    const products = await Product.find({
      isNewArrival: true
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 4. Get products by category
router.get('/category/:category', async (req, res) => {
  try {
    const products = await Product.find({
      category: req.params.category
    });
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// 5. Get single product
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        message: 'Product not found'
      });
    }

    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
