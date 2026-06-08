const Order = require("../models/Order");

const createOrder = async (req, res) => {
  try {
    const order = new Order(req.body);

    await order.save();

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getOrders = async (req, res) => {
  try {
    const orders = await Order.find();

    res.json(orders);
  } catch (error) {
    res.status(500).json(error);
  }
};

module.exports = {
  createOrder,
  getOrders
};