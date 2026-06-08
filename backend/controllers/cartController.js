const Cart = require("../models/Cart");

const getCartItems = async (req, res) => {
  try {
    const items = await Cart.find().populate("productId");

    res.json(items);
  } catch (error) {
    res.status(500).json(error);
  }
};

const addToCart = async (req, res) => {
  try {
    const { productId, quantity } = req.body;

    const item = new Cart({
      productId,
      quantity
    });

    await item.save();

    res.status(201).json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};

const removeFromCart = async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);

    res.json({
      message: "Item removed"
    });
  } catch (error) {
    res.status(500).json(error);
  }
};

const updateCart = async (req, res) => {
  try {
    const item = await Cart.findByIdAndUpdate(
      req.params.id,
      {
        quantity: req.body.quantity
      },
      {
        new: true
      }
    );

    res.json(item);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  getCartItems,
  addToCart,
  removeFromCart,
  updateCart
};