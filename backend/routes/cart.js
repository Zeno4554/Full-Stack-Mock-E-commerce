// backend/routes/cart.js
const express = require('express');
const router = express.Router();
const Cart = require('../models/Cart');
const Product = require('../models/Product');

const MOCK_USER_ID = 'mock-user-001';

// @route   GET /api/cart
// @desc    Get cart items with total
// @access  Public
router.get('/', async (req, res, next) => {
  try {
    let cart = await Cart.findOne({ userId: MOCK_USER_ID }).populate('items.product');
    
    if (!cart) {
      cart = await Cart.create({ userId: MOCK_USER_ID, items: [] });
    }
    
    res.json({
      success: true,
      data: cart
    });
  } catch (error) {
    next(error);
  }
});

// @route   POST /api/cart
// @desc    Add item to cart
// @access  Public
router.post('/', async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    
    // Validate input
    if (!productId) {
      return res.status(400).json({
        success: false,
        message: 'Product ID is required'
      });
    }
    
    // Check if product exists
    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found'
      });
    }
    
    // Check stock
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: 'Insufficient stock'
      });
    }
    
    // Find or create cart
    let cart = await Cart.findOne({ userId: MOCK_USER_ID });
    if (!cart) {
      cart = new Cart({ userId: MOCK_USER_ID, items: [] });
    }
    
    // Check if item already exists in cart
    const existingItemIndex = cart.items.findIndex(
      item => item.product.toString() === productId
    );
    
    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cart.items[existingItemIndex].quantity += quantity;
    } else {
      // Add new item
      cart.items.push({ product: productId, quantity });
    }
    
    await cart.save();
    await cart.populate('items.product');
    
    res.json({
      success: true,
      message: 'Item added to cart',
      data: cart
    });
  } catch (error) {
    next(error);
  }
});

// @route   PUT /api/cart/:itemId
// @desc    Update cart item quantity
// @access  Public
router.put('/:itemId', async (req, res, next) => {
  try {
    const { quantity } = req.body;
    
    if (!quantity || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: 'Valid quantity is required'
      });
    }
    
    const cart = await Cart.findOne({ userId: MOCK_USER_ID });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    const item = cart.items.id(req.params.itemId);
    if (!item) {
      return res.status(404).json({
        success: false,
        message: 'Item not found in cart'
      });
    }
    
    item.quantity = quantity;
    await cart.save();
    await cart.populate('items.product');
    
    res.json({
      success: true,
      message: 'Cart updated',
      data: cart
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/cart/:itemId
// @desc    Remove item from cart
// @access  Public
router.delete('/:itemId', async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: MOCK_USER_ID });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    // Remove item using pull
    cart.items.pull(req.params.itemId);
    await cart.save();
    await cart.populate('items.product');
    
    res.json({
      success: true,
      message: 'Item removed from cart',
      data: cart
    });
  } catch (error) {
    next(error);
  }
});

// @route   DELETE /api/cart
// @desc    Clear cart
// @access  Public
router.delete('/', async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ userId: MOCK_USER_ID });
    
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Cart not found'
      });
    }
    
    cart.items = [];
    await cart.save();
    
    res.json({
      success: true,
      message: 'Cart cleared',
      data: cart
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;