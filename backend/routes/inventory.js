const express = require('express');
const router = express.Router();
const Sweet = require('../models/Sweet');
const auth = require('../middleware/auth');
const admin = require('../middleware/admin');

// @route   POST /api/inventory/:id/purchase
// @desc    Purchase a sweet, decreasing its quantity
// @access  Private
router.post('/:id/purchase', auth, async (req, res) => {
  try {
    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({ msg: 'Sweet not found' });
    }

    // Initialize quantity if it doesn't exist on old documents
    if (sweet.quantity == null) {
      sweet.quantity = 0;
    }

    if (sweet.quantity <= 0) {
      return res.status(400).json({ msg: 'Out of stock' });
    }

    sweet.quantity -= 1;
    await sweet.save();

    res.json(sweet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

// @route   POST /api/inventory/:id/restock
// @desc    Restock a sweet, increasing its quantity
// @access  Admin
router.post('/:id/restock', [auth, admin], async (req, res) => {
  try {
    const { quantity } = req.body;

    if (typeof quantity !== 'number' || quantity <= 0) {
      return res.status(400).json({ msg: 'Invalid quantity' });
    }

    const sweet = await Sweet.findById(req.params.id);

    if (!sweet) {
      return res.status(404).json({ msg: 'Sweet not found' });
    }

    // Initialize quantity if it doesn't exist on old documents
    if (sweet.quantity == null) {
      sweet.quantity = 0;
    }

    sweet.quantity += quantity;
    await sweet.save();

    res.json(sweet);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

module.exports = router;
