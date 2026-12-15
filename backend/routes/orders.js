const router = require('express').Router();
const auth = require('../middleware/auth');
const Order = require('../models/order');
const Product = require('../models/product');

router.post('/', auth, async (req, res) => {
  try {
    const { items, name, phone, address } = req.body;

    const validItems = Array.isArray(items) && items.length &&
      items.every(i => i && Number.isInteger(i.qty) && i.qty > 0);

    if (!validItems || !name || !phone || !address) {
      return res.status(400).json({ message: 'Please fill all details' });
    }

    // Price database la irundhu edukurom
    const products = await Product.find({ _id: { $in: items.map(i => i.productId) } });

    const orderItems = [];
    for (const item of items) {
      const product = products.find(p => p.id === item.productId);
      if (!product) {
        return res.status(400).json({ message: 'A product in your bag is not available' });
      }
      orderItems.push({ product: product._id, name: product.name, price: product.price, qty: item.qty });
    }

    const total = orderItems.reduce((sum, i) => sum + i.price * i.qty, 0);
    const order = await Order.create({ user: req.userId, items: orderItems, total, name, phone, address });

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Order CANCEL area 
 // En orders (pudhusu mela)
router.get('/', auth, async (req, res) => {
  try {
    res.json(await Order.find({ user: req.userId }).sort({ createdAt: -1 }));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Cancel: sondha order, 'Placed' na mattum
router.put('/:id/cancel', auth, async (req, res) => {
  try {
    const order = await Order.findOneAndUpdate(
      { _id: req.params.id, user: req.userId, status: 'Placed' },
      { status: 'Cancelled' },
      { returnDocument: 'after' }
    );

    if (!order) {
      return res.status(400).json({ message: 'This order cannot be cancelled' });
    }

    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;