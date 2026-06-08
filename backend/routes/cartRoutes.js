const express = require("express");

const router = express.Router();

const {
  getCartItems,
  addToCart,
  removeFromCart,
  updateCart
} = require("../controllers/cartController");

router.get("/", getCartItems);

router.post("/", addToCart);

router.put("/:id", updateCart);

router.delete("/:id", removeFromCart);

module.exports = router;