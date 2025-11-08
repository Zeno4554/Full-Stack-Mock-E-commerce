// backend/routes/checkout.js
const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');

const MOCK_USER_ID = 'mock-user-001';

// @route   POST /api/checkout
// @desc    Process checkout and generate mock receipt
// @access  Public
router.post('/', async (req, res, next) => {
  try {
    const { name, email } = req.body;
    
    // Validate input
    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: 'Name and email are required'
      });
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid email address'
      });
    }
    
    // Get cart
    const cart = await Cart.findOne({ userId: MOCK_USER_ID }).populate('items.product');
    
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Cart is empty'
      });
    }
    
    // Generate receipt
    const receipt = {
      orderId: `ORD-${Date.now()}`,
      customerName: name,
      customerEmail: email,
      items: cart.items.map(item => ({
        productId: item.product._id,
        productName: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
        subtotal: item.product.price * item.quantity
      })),
      total: cart.total,
      timestamp: new Date().toISOString(),
      status: 'completed'
    };
    
    // Clear cart after checkout
    cart.items = [];
    await cart.save();
    
    res.json({
      success: true,
      message: 'Order placed successfully',
      data: receipt
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;